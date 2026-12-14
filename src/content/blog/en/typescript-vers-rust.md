---
title: 'From TypeScript to Rust: what really changes'
description: 'Ownership, error handling, the type system: the differences that matter when moving from TypeScript to Rust, and how to approach them.'
date: 2026-12-14
---

TypeScript and Rust share a promise: catch errors before runtime thanks to types. Yet moving from one to the other is often confusing. The two languages do not protect you from the same problems, and Rust asks you to think about things JavaScript handles for you.

<!-- TO COMPLETE: why you moved to Rust, and on which project. -->

## 1. Memory is no longer invisible

In TypeScript, an object lives as long as something references it, and the garbage collector does the rest. In Rust, every value has **a single owner**. When the owner goes out of scope, the value is freed.

```rust
let a = String::from("hello");
let b = a;            // ownership moves to b
println!("{a}");      // compile error: a has been moved
```

To share a value without giving it away, you **borrow** it with `&` (read) or `&mut` (write). The core rule: either many readers or one writer, never both at once. It feels restrictive at first, but it removes a whole family of bugs, such as mutating an array while iterating over it.

A tip to get started: don't hesitate to `.clone()` or to use `String` instead of `&str`. Optimising borrows can come later.

## 2. Errors are values

In TypeScript, any function can throw, and its return type says nothing about it. In Rust, a fallible function returns a `Result<T, E>`, and the caller must handle both cases.

```rust
fn parse_port(s: &str) -> Result<u16, std::num::ParseIntError> {
    s.parse::<u16>()
}

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let port = parse_port("8080")?; // ? propagates the error to the caller
    println!("{port}");
    Ok(())
}
```

The `?` operator makes this style almost as light as `try/catch`, while keeping errors visible in signatures. In an application, the `anyhow` crate simplifies propagation; in a library, `thiserror` helps define precise error types.

## 3. No more `null` or `undefined`

The absence of a value is expressed with `Option<T>`: `Some(value)` or `None`. It is the equivalent of `T | undefined` with `strictNullChecks`, but with no escape hatch: you cannot use the value without handling `None`.

## 4. From structural to nominal types

TypeScript is structural: two objects with the same shape are interchangeable. Rust is nominal: two different `struct`s never are, even with identical fields. On the other hand, Rust `enum`s carry data, which neatly replaces discriminated unions:

```rust
enum Event {
    Click { x: i32, y: i32 },
    Key(char),
    Quit,
}
```

A `match` on an `enum` is exhaustive: adding a variant breaks compilation everywhere it is not handled.

## 5. Traits instead of classes

Rust has no inheritance. Shared behaviour goes through **traits**, close to TypeScript interfaces, but you can implement them for existing types. `Display`, `From`, `Serialize`: much of the ecosystem relies on this mechanism.

## Where to start

- [The Rust Programming Language](https://doc.rust-lang.org/book/), the official book, free online;
- [Rustlings](https://github.com/rust-lang/rustlings), small exercises to fix;
- a concrete, limited project, such as a small CLI or API, rather than a full rewrite.

The Rust compiler is demanding, but its error messages are among the most helpful there are. Reading them carefully is part of learning the language.
