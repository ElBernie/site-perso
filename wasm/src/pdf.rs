//! Écriture d'un PDF 1.4 minimal : une page, deux polices standard, des liens cliquables.

use crate::Card;

/// 85 × 55 mm en points PDF.
const W: f32 = 240.94;
const H: f32 = 155.91;
const LEFT: f32 = 24.0;
const MAX_TEXT: f32 = W - LEFT - 18.0;

/// Bleu pétrole du site (#0e6273).
const ACCENT: &str = "0.055 0.384 0.451";
const MUTED: &str = "0.42 0.43 0.46";
const INK: &str = "0.086 0.094 0.114";

#[derive(Clone, Copy)]
enum Font {
    Regular,
    Bold,
}

impl Font {
    fn res(self) -> &'static str {
        match self {
            Font::Regular => "/F1",
            Font::Bold => "/F2",
        }
    }

    /// Chasse des glyphes ASCII imprimables (métriques AFM d'Helvetica, en millièmes de cadratin).
    fn width(self, c: u8) -> u16 {
        const REGULAR: [u16; 95] = [
            278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556,
            556, 556, 556, 556, 556, 556, 556, 556, 278, 278, 584, 584, 584, 556, 1015, 667, 667, 722,
            722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778, 667, 778, 722, 667, 611, 722,
            667, 944, 667, 667, 611, 278, 278, 278, 469, 556, 333, 556, 556, 500, 556, 556, 278, 556,
            556, 222, 222, 500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500,
            500, 334, 260, 334, 584,
        ];
        const BOLD: [u16; 95] = [
            278, 333, 474, 556, 556, 889, 722, 238, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556,
            556, 556, 556, 556, 556, 556, 556, 556, 333, 333, 584, 584, 584, 611, 975, 722, 722, 722,
            722, 667, 611, 778, 722, 278, 556, 722, 611, 833, 722, 778, 667, 778, 722, 667, 611, 722,
            667, 944, 667, 667, 611, 333, 278, 333, 584, 556, 333, 556, 611, 556, 611, 556, 333, 611,
            611, 278, 278, 556, 278, 889, 611, 611, 611, 611, 389, 556, 333, 611, 556, 778, 556, 556,
            500, 389, 280, 389, 584,
        ];
        let table = match self {
            Font::Regular => &REGULAR,
            Font::Bold => &BOLD,
        };
        match c {
            32..=126 => table[(c - 32) as usize],
            // Lettres accentuées et signes Windows-1252 : chasse moyenne d'une minuscule.
            _ => 556,
        }
    }

    fn text_width(self, text: &[u8], size: f32) -> f32 {
        text.iter().map(|&c| self.width(c) as f32).sum::<f32>() * size / 1000.0
    }
}

/// Convertit en WinAnsiEncoding (Windows-1252), l'encodage des polices standard du PDF.
fn win_ansi(s: &str) -> Vec<u8> {
    s.chars()
        .map(|c| match c as u32 {
            0x20..=0x7e | 0xa0..=0xff => c as u8,
            _ => match c {
                '€' => 0x80, '‚' => 0x82, 'ƒ' => 0x83, '„' => 0x84, '…' => 0x85, '†' => 0x86,
                '‡' => 0x87, 'ˆ' => 0x88, '‰' => 0x89, 'Š' => 0x8a, '‹' => 0x8b, 'Œ' => 0x8c,
                'Ž' => 0x8e, '‘' => 0x91, '’' => 0x92, '“' => 0x93, '”' => 0x94, '•' => 0x95,
                '–' => 0x96, '—' => 0x97, '˜' => 0x98, '™' => 0x99, 'š' => 0x9a, '›' => 0x9b,
                'œ' => 0x9c, 'ž' => 0x9e, 'Ÿ' => 0x9f, '→' => b'>',
                _ => b'?',
            },
        })
        .collect()
}

/// Petit tampon d'écriture : nombres à deux décimales sans passer par `core::fmt`, plus lourd en Wasm.
struct Buf(Vec<u8>);

impl Buf {
    fn s(&mut self, s: &str) -> &mut Self {
        self.0.extend_from_slice(s.as_bytes());
        self
    }

    fn uint(&mut self, mut n: usize) -> &mut Self {
        let mut digits = [0u8; 20];
        let mut i = digits.len();
        loop {
            i -= 1;
            digits[i] = b'0' + (n % 10) as u8;
            n /= 10;
            if n == 0 {
                break;
            }
        }
        self.0.extend_from_slice(&digits[i..]);
        self
    }

    /// Nombre suivi d'une espace, arrondi au centième.
    fn n(&mut self, v: f32) -> &mut Self {
        let neg = v < 0.0;
        let cents = ((if neg { -v } else { v }) * 100.0 + 0.5) as usize;
        if neg && cents > 0 {
            self.s("-");
        }
        self.uint(cents / 100);
        let frac = cents % 100;
        if frac != 0 {
            self.s(".");
            self.uint(frac / 10);
            if frac % 10 != 0 {
                self.uint(frac % 10);
            }
        }
        self.s(" ")
    }

    /// Chaîne littérale PDF, avec échappement des délimiteurs et des octets non ASCII.
    fn lit(&mut self, bytes: &[u8]) -> &mut Self {
        self.0.push(b'(');
        for &b in bytes {
            match b {
                b'(' | b')' | b'\\' => self.0.extend_from_slice(&[b'\\', b]),
                0x20..=0x7e => self.0.push(b),
                _ => self.0.extend_from_slice(&[
                    b'\\',
                    b'0' + (b >> 6),
                    b'0' + ((b >> 3) & 7),
                    b'0' + (b & 7),
                ]),
            }
        }
        self.0.push(b')');
        self
    }

    /// Texte réduit si besoin pour tenir dans `MAX_TEXT`, sans descendre sous `min`.
    fn text(&mut self, font: Font, size: f32, min: f32, y: f32, color: &str, text: &str) -> f32 {
        let bytes = win_ansi(text);
        let natural = font.text_width(&bytes, 1.0);
        let size = if natural * size > MAX_TEXT { (MAX_TEXT / natural).max(min) } else { size };
        self.s("BT ").s(font.res()).s(" ").n(size).s("Tf ").s(color).s(" rg ").n(LEFT).n(y).s("Td ");
        self.lit(&bytes).s(" Tj ET\n");
        font.text_width(&bytes, size)
    }
}

/// Zone cliquable ajoutée sur une ligne de texte.
struct Link {
    uri: Vec<u8>,
    y: f32,
    width: f32,
    size: f32,
}

pub fn render(card: &Card) -> Vec<u8> {
    let mut c = Buf(Vec::with_capacity(1024));
    let mut links = Vec::new();

    // Bandeau vertical à gauche.
    c.s(ACCENT).s(" rg 0 0 ").n(7.0).n(H).s("re f\n");

    c.text(Font::Bold, 15.0, 8.0, H - 44.0, INK, card.name);
    c.text(Font::Regular, 9.0, 6.0, H - 58.0, MUTED, card.title);

    // Filet d'accent sous le bloc nom / fonction.
    c.s(ACCENT).s(" RG 0.8 w ").n(LEFT).n(H - 70.0).s("m ").n(LEFT + 26.0).n(H - 70.0).s("l S\n");

    let lines = [
        (card.email, "mailto:", 52.0),
        (card.site, "https://", 40.0),
    ];
    for (value, scheme, y) in lines {
        if value.is_empty() {
            continue;
        }
        let width = c.text(Font::Regular, 8.0, 5.5, y, INK, value);
        let mut uri = Vec::new();
        if !value.contains(':') {
            uri.extend_from_slice(scheme.as_bytes());
        }
        uri.extend(win_ansi(value));
        links.push(Link { uri, y, width, size: 8.0 });
    }

    c.text(Font::Regular, 5.0, 4.0, 14.0, MUTED, card.footer);

    // Objets : 1 catalogue, 2 arbre des pages, 3 page, 4-5 polices, 6 contenu, 7 infos, 8+ liens.
    let mut objects: Vec<Vec<u8>> = Vec::new();
    objects.push(b"<< /Type /Catalog /Pages 2 0 R >>".to_vec());
    objects.push(b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>".to_vec());

    let mut page = Buf(Vec::new());
    page.s("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ").n(W).n(H).s("]");
    page.s(" /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R");
    if !links.is_empty() {
        page.s(" /Annots [");
        for i in 0..links.len() {
            page.uint(8 + i).s(" 0 R ");
        }
        page.s("]");
    }
    page.s(" >>");
    objects.push(page.0);

    for base in ["Helvetica", "Helvetica-Bold"] {
        let mut f = Buf(Vec::new());
        f.s("<< /Type /Font /Subtype /Type1 /BaseFont /").s(base).s(" /Encoding /WinAnsiEncoding >>");
        objects.push(f.0);
    }

    let mut stream = Buf(Vec::new());
    stream.s("<< /Length ").uint(c.0.len()).s(" >>\nstream\n");
    stream.0.extend_from_slice(&c.0);
    stream.s("endstream");
    objects.push(stream.0);

    let mut info = Buf(Vec::new());
    info.s("<< /Title ").lit(&win_ansi(card.name)).s(" /Producer (carte.wasm, Rust)").s(" >>");
    objects.push(info.0);

    for link in &links {
        let mut a = Buf(Vec::new());
        a.s("<< /Type /Annot /Subtype /Link /Border [0 0 0] /Rect [");
        a.n(LEFT - 1.0).n(link.y - 2.5).n(LEFT + link.width + 1.0).n(link.y + link.size);
        a.s("] /A << /S /URI /URI ").lit(&link.uri).s(" >> >>");
        objects.push(a.0);
    }

    // Assemblage avec table de références croisées.
    let mut out = Buf(Vec::with_capacity(2048));
    out.s("%PDF-1.4\n%\u{e2}\u{e3}\n");
    let mut offsets = Vec::with_capacity(objects.len());
    for (i, obj) in objects.iter().enumerate() {
        offsets.push(out.0.len());
        out.uint(i + 1).s(" 0 obj\n");
        out.0.extend_from_slice(obj);
        out.s("\nendobj\n");
    }
    let xref = out.0.len();
    out.s("xref\n0 ").uint(objects.len() + 1).s("\n0000000000 65535 f \n");
    for off in offsets {
        let mut digits = Buf(Vec::new());
        digits.uint(off);
        for _ in digits.0.len()..10 {
            out.s("0");
        }
        out.0.extend_from_slice(&digits.0);
        out.s(" 00000 n \n");
    }
    out.s("trailer\n<< /Size ").uint(objects.len() + 1).s(" /Root 1 0 R /Info 7 0 R >>\nstartxref\n");
    out.uint(xref).s("\n%%EOF\n");
    out.0
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn produit_un_pdf_valide() {
        let card = Card::parse("Élise Le Goff\nDéveloppeuse (Rust)\nelise@example.org\nexample.org\nGénéré dans le navigateur");
        let pdf = render(&card);
        assert!(pdf.starts_with(b"%PDF-1.4"));
        assert!(pdf.ends_with(b"%%EOF\n"));
        let text = String::from_utf8_lossy(&pdf);
        assert!(text.contains("(\\311lise Le Goff)"));
        assert!(text.contains("(D\\351veloppeuse \\(Rust\\))"));
        assert!(text.contains("/URI (mailto:elise@example.org)"));
        assert!(text.contains("/URI (https://example.org)"));
    }

    #[test]
    fn nombres_sans_fmt() {
        let mut b = Buf(Vec::new());
        b.n(240.94).n(7.0).n(-2.5).n(0.05);
        assert_eq!(b.0, b"240.94 7 -2.5 0.05 ");
    }
}
