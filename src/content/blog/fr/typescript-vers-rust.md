---
title: 'De TypeScript à Rust : ce qui change vraiment'
description: "Ownership, gestion des erreurs, système de types : les différences qui comptent quand on passe de TypeScript à Rust, et comment les aborder."
date: 2026-12-14
---

TypeScript et Rust partagent une promesse : attraper les erreurs avant l'exécution grâce aux types. Pourtant, le passage de l'un à l'autre déroute souvent. Les deux langages ne protègent pas contre les mêmes problèmes, et Rust demande de penser à des choses que JavaScript gère pour vous.

<!-- À COMPLÉTER : pourquoi vous êtes passé à Rust, et sur quel projet. -->

## 1. La mémoire n'est plus invisible

En TypeScript, un objet vit tant qu'une référence pointe vers lui, et le ramasse-miettes s'occupe du reste. En Rust, chaque valeur a **un seul propriétaire**. Quand le propriétaire sort de sa portée, la valeur est libérée.

```rust
let a = String::from("bonjour");
let b = a;            // la propriété passe à b
println!("{a}");      // erreur de compilation : a a été déplacée
```

Pour partager une valeur sans la céder, on l'**emprunte** avec `&` (lecture) ou `&mut` (écriture). La règle centrale : soit plusieurs lectures, soit une seule écriture, jamais les deux en même temps. C'est contraignant au début, mais cela élimine toute une famille de bugs, comme la modification d'un tableau pendant qu'on le parcourt.

Un conseil pour démarrer : n'hésitez pas à cloner (`.clone()`) ou à utiliser `String` plutôt que `&str`. Optimiser les emprunts viendra plus tard.

## 2. Les erreurs sont des valeurs

En TypeScript, n'importe quelle fonction peut lever une exception, et le type de retour n'en dit rien. En Rust, une fonction faillible renvoie un `Result<T, E>`, et l'appelant est obligé de traiter les deux cas.

```rust
fn parse_port(s: &str) -> Result<u16, std::num::ParseIntError> {
    s.parse::<u16>()
}

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let port = parse_port("8080")?; // ? propage l'erreur à l'appelant
    println!("{port}");
    Ok(())
}
```

L'opérateur `?` rend ce style presque aussi léger qu'un `try/catch`, tout en gardant les erreurs visibles dans les signatures. Dans une application, la crate `anyhow` simplifie la propagation ; dans une bibliothèque, `thiserror` aide à définir des types d'erreur précis.

## 3. Plus de `null` ni d'`undefined`

L'absence de valeur s'exprime avec `Option<T>` : `Some(valeur)` ou `None`. C'est l'équivalent de `T | undefined` avec `strictNullChecks`, mais sans échappatoire : on ne peut pas utiliser la valeur sans avoir traité le cas `None`.

## 4. Des types structurels aux types nominaux

TypeScript est structurel : deux objets de même forme sont interchangeables. Rust est nominal : deux `struct` différentes ne le sont jamais, même avec les mêmes champs. En revanche, les `enum` de Rust portent des données, ce qui remplace avantageusement les unions discriminées :

```rust
enum Event {
    Click { x: i32, y: i32 },
    Key(char),
    Quit,
}
```

Le `match` sur un `enum` est exhaustif : ajouter une variante fait échouer la compilation partout où elle n'est pas gérée.

## 5. Les traits plutôt que les classes

Rust n'a pas d'héritage. Le comportement partagé passe par des **traits**, proches des interfaces TypeScript, mais qu'on peut implémenter pour des types existants. `Display`, `From`, `Serialize` : une grande partie de l'écosystème repose sur ce mécanisme.

## Par où commencer

- [The Rust Programming Language](https://doc.rust-lang.org/book/), le livre officiel, gratuit en ligne ;
- [Rustlings](https://github.com/rust-lang/rustlings), de petits exercices à corriger ;
- un projet concret et limité, comme une petite CLI ou une API, plutôt qu'une réécriture complète.

Le compilateur Rust est exigeant, mais ses messages d'erreur sont parmi les plus pédagogiques qui soient. Le lire attentivement fait partie de l'apprentissage.
