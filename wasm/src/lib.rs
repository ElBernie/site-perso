//! Carte de visite au format PDF (85 × 55 mm), écrite octet par octet, sans dépendance.
//!
//! Le module est compilé en WebAssembly et appelé depuis la page d'accueil du site :
//! le PDF est produit entièrement dans le navigateur du visiteur, rien ne part sur un serveur.
//!
//! Interface exposée à JavaScript (ABI brute, sans wasm-bindgen, pour garder un module léger) :
//! - `alloc(len)` réserve `len` octets et renvoie leur adresse ;
//! - `generate(ptr, len)` lit les champs (UTF-8, séparés par `\n` : nom, fonction, email, site, mention)
//!   et renvoie la taille du PDF produit ;
//! - `output_ptr()` renvoie l'adresse du PDF produit.

mod pdf;

use std::cell::RefCell;

thread_local! {
    static INPUT: RefCell<Vec<u8>> = const { RefCell::new(Vec::new()) };
    static OUTPUT: RefCell<Vec<u8>> = const { RefCell::new(Vec::new()) };
}

/// Champs de la carte.
pub struct Card<'a> {
    pub name: &'a str,
    pub title: &'a str,
    pub email: &'a str,
    pub site: &'a str,
    pub footer: &'a str,
}

impl<'a> Card<'a> {
    /// Lit les champs séparés par des retours à la ligne ; les champs absents restent vides.
    pub fn parse(input: &'a str) -> Self {
        let mut it = input.split('\n').map(str::trim);
        let mut next = || it.next().unwrap_or("");
        Card { name: next(), title: next(), email: next(), site: next(), footer: next() }
    }
}

#[unsafe(no_mangle)]
pub extern "C" fn alloc(len: usize) -> *mut u8 {
    INPUT.with_borrow_mut(|buf| {
        buf.clear();
        buf.resize(len, 0);
        buf.as_mut_ptr()
    })
}

#[unsafe(no_mangle)]
pub extern "C" fn generate(len: usize) -> usize {
    let pdf = INPUT.with_borrow(|buf| {
        let text = String::from_utf8_lossy(&buf[..len.min(buf.len())]);
        pdf::render(&Card::parse(&text))
    });
    OUTPUT.with_borrow_mut(|out| {
        *out = pdf;
        out.len()
    })
}

#[unsafe(no_mangle)]
pub extern "C" fn output_ptr() -> *const u8 {
    OUTPUT.with_borrow(|out| out.as_ptr())
}
