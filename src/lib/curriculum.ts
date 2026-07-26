export type Lesson = {
  id: string;
  slug: string;
  title: string;
  duration: number;
  summary: string;
  content: string;
  starterCode: string;
  solution?: string;
  challenge?: string;
  tips?: string[];
};

export type Module = {
  id: string;
  slug: string;
  number: number;
  title: string;
  description: string;
  level: "Beginner" | "Intermediate" | "Advanced" | "Quant";
  color: string;
  lessons: Lesson[];
};

export const curriculum: Module[] = [
  {
    id: "m01",
    slug: "foundations",
    number: 1,
    title: "Rust Foundations",
    description: "Install mindset, Hello World, variables, types, and the compiler as your teacher.",
    level: "Beginner",
    color: "#c45c26",
    lessons: [
      {
        id: "m01-l01",
        slug: "why-rust",
        title: "Why Rust for Finance?",
        duration: 12,
        summary: "Memory safety, speed, and reliability — why quants and trading systems pick Rust.",
        content: `## Why Rust?

Rust gives you **C/C++-level performance** with **memory safety without a garbage collector**. For quantitative finance that means:

- Low-latency pricing engines and market data pipelines
- Safe concurrency for Monte Carlo and risk systems
- Zero-cost abstractions so high-level math still compiles to tight machine code
- A compiler that catches entire classes of bugs *before* production

## The Rust mental model

1. **Ownership** — every value has one owner
2. **Borrowing** — share data without copying or races
3. **Types as contracts** — the type system encodes invariants

## Your first program

Every Rust binary starts at \`fn main()\`. The \`println!\` macro prints to stdout (note the \`!\` — macros are special).

### Try it

Run the starter code below. Change the message. Then print two lines.`,
        starterCode: `fn main() {
    println!("Hello, quant world!");
    // Challenge: print your name and today's P&L
}`,
        solution: `fn main() {
    println!("Hello, quant world!");
    println!("Trader: Ada");
    println!("P&L today: +$12,450.00");
}`,
        challenge: "Print three lines: your name, a fake portfolio value, and a status (open/closed).",
        tips: [
          "println! is a macro — the ! is required",
          "Statements end with semicolons",
          "String literals use double quotes",
        ],
      },
      {
        id: "m01-l02",
        slug: "variables-mutability",
        title: "Variables & Mutability",
        duration: 15,
        summary: "let, mut, shadowing, and constants — immutability by default.",
        content: `## Immutability by default

In Rust, bindings are **immutable** unless you mark them \`mut\`:

\`\`\`rust
let price = 100.5;      // cannot reassign
let mut volume = 1_000; // can reassign
volume = 1_200;
\`\`\`

This is intentional: fewer surprises in concurrent and financial code.

## Shadowing

You can redeclare a name with \`let\` again — useful for transforms:

\`\`\`rust
let n = "42";
let n: i32 = n.parse().unwrap();
\`\`\`

## Constants

\`const\` values are always immutable and must have a type:

\`\`\`rust
const TRADING_DAYS: u32 = 252;
\`\`\`

### Exercise

Create price, quantity, and notional (price × quantity). Make quantity mutable and update it.`,
        starterCode: `fn main() {
    let price = 150.25_f64;
    // TODO: mut quantity, update it, compute notional
    let quantity = 100;

    println!("price = {}", price);
    println!("quantity = {}", quantity);
}`,
        solution: `fn main() {
    let price = 150.25_f64;
    let mut quantity = 100;
    quantity = 150;
    let notional = price * quantity as f64;

    println!("price = {}", price);
    println!("quantity = {}", quantity);
    println!("notional = {:.2}", notional);
}`,
        challenge: "Add a const MAX_POSITION and clamp quantity so it never exceeds that max.",
        tips: [
          "Use mut only when you need to reassign",
          "as f64 casts integers for multiplication",
          "{:.2} formats floats to 2 decimals",
        ],
      },
      {
        id: "m01-l03",
        slug: "types-and-ops",
        title: "Scalar Types & Operators",
        duration: 18,
        summary: "Integers, floats, bools, chars, and arithmetic used in finance.",
        content: `## Scalar types

| Type | Example | Use in quant |
|------|---------|--------------|
| \`i32\` / \`i64\` | \`42\` | counts, days |
| \`u32\` / \`u64\` | \`252\` | non-negative sizes |
| \`f64\` | \`0.05\` | rates, prices (double) |
| \`bool\` | \`true\` | flags |
| \`char\` | \`'A'\` | unicode scalar |

Prefer **\`f64\`** for market math unless you have a fixed-point strategy.

## Integer overflow

In debug builds, overflow **panics**. In release, it wraps. For money-critical code, use checked methods:

\`\`\`rust
let x: u32 = 10;
let y = x.checked_add(20); // Option<u32>
\`\`\`

## Compound literals

Tuples and arrays are covered next module — for now focus on scalars and expressions.

### Exercise

Compute simple interest: \`I = P * r * t\`. Print principal, rate, years, and interest.`,
        starterCode: `fn main() {
    let principal: f64 = 10_000.0;
    let rate: f64 = 0.05; // 5%
    let years: f64 = 3.0;

    // TODO: interest = principal * rate * years
    // println! all four values
}`,
        solution: `fn main() {
    let principal: f64 = 10_000.0;
    let rate: f64 = 0.05;
    let years: f64 = 3.0;
    let interest = principal * rate * years;

    println!("Principal: \${:.2}", principal);
    println!("Rate: {:.1}%", rate * 100.0);
    println!("Years: {}", years);
    println!("Simple interest: \${:.2}", interest);
}`,
        challenge: "Also print future value FV = P * (1 + r*t).",
        tips: [
          "f64 is the default float type",
          "Use _ in numbers: 10_000.0 for readability",
          "Cast carefully — prefer same types in arithmetic",
        ],
      },
      {
        id: "m01-l04",
        slug: "functions-control",
        title: "Functions & Control Flow",
        duration: 20,
        summary: "fn, return values, if expressions, loops, and match preview.",
        content: `## Functions

\`\`\`rust
fn mid_price(bid: f64, ask: f64) -> f64 {
    (bid + ask) / 2.0
}
\`\`\`

The last expression **without** a semicolon is the return value. \`return\` works but is less idiomatic for the final value.

## if is an expression

\`\`\`rust
let side = if qty > 0 { "long" } else { "short" };
\`\`\`

Both branches must produce the same type.

## Loops

- \`loop\` — infinite until \`break\`
- \`while\` — condition loop
- \`for x in 0..n\` — range iteration (half-open)

### Exercise

Write \`fn compound(p, r, n) -> f64\` for annual compound growth and print year-by-year balances.`,
        starterCode: `fn compound(principal: f64, rate: f64, years: u32) -> f64 {
    // TODO: P * (1+r)^n using a loop or .powi
    principal
}

fn main() {
    let p = 10_000.0;
    let r = 0.07;
    let n = 5;

    println!("Final: {:.2}", compound(p, r, n));

    // Bonus: print each year
}`,
        solution: `fn compound(principal: f64, rate: f64, years: u32) -> f64 {
    principal * (1.0 + rate).powi(years as i32)
}

fn main() {
    let mut balance = 10_000.0;
    let rate = 0.07;

    for year in 1..=5 {
        balance *= 1.0 + rate;
        println!("Year {}: \${:.2}", year, balance);
    }

    println!("via formula: \${:.2}", compound(10_000.0, 0.07, 5));
}`,
        challenge: "Add monthly compounding: rate/12 and years*12 periods.",
        tips: [
          "powi is for integer exponents on f64",
          "1..=5 is inclusive range",
          "Functions take ownership unless you borrow (next modules)",
        ],
      },
    ],
  },
  {
    id: "m02",
    slug: "ownership",
    number: 2,
    title: "Ownership & Borrowing",
    description: "The heart of Rust: move semantics, references, slices, and the borrow checker.",
    level: "Beginner",
    color: "#3a6b8a",
    lessons: [
      {
        id: "m02-l01",
        slug: "ownership-moves",
        title: "Ownership & Moves",
        duration: 22,
        summary: "Stack vs heap, String vs &str, move semantics, and Clone.",
        content: `## Ownership rules

1. Each value has exactly **one owner**
2. When the owner goes out of scope, the value is **dropped**
3. Assignment of non-\`Copy\` types **moves** the value

\`\`\`rust
let s1 = String::from("AAPL");
let s2 = s1; // s1 moved — cannot use s1 anymore
\`\`\`

Types like \`i32\` and \`f64\` implement \`Copy\` and are duplicated on assign.

## String vs &str

- \`String\` — owned, growable, heap
- \`&str\` — borrowed string slice (view)

### Exercise

Create a function that takes ownership of a \`String\` ticker and returns a formatted order label. Observe the move.`,
        starterCode: `fn make_label(ticker: String, side: &str) -> String {
    format!("{} order for {}", side, ticker)
}

fn main() {
    let symbol = String::from("MSFT");
    let label = make_label(symbol, "BUY");
    println!("{}", label);
    // println!("{}", symbol); // uncomment to see the error
}`,
        solution: `fn make_label(ticker: String, side: &str) -> String {
    format!("{} order for {}", side, ticker)
}

fn main() {
    let symbol = String::from("MSFT");
    // Clone if you still need symbol after the call
    let label = make_label(symbol.clone(), "BUY");
    println!("{}", label);
    println!("still own: {}", symbol);
}`,
        challenge: "Rewrite make_label to take &str instead of String so no move/clone is needed.",
        tips: [
          "Move errors are your friend — they prevent use-after-free",
          "Clone is explicit and intentional",
          "Prefer borrowing (&T) when you only need to read",
        ],
      },
      {
        id: "m02-l02",
        slug: "references-borrowing",
        title: "References & Borrowing",
        duration: 20,
        summary: "Shared (&T) and mutable (&mut T) references; the exclusive-mut rule.",
        content: `## Borrowing

Instead of moving, **borrow**:

\`\`\`rust
fn len(s: &String) -> usize {
    s.len()
}
\`\`\`

## Rules

- Many **immutable** borrows **or** one **mutable** borrow
- Never both at the same time
- References must always be valid (no dangling)

\`\`\`rust
let mut book = String::from("limit");
let r1 = &book;
let r2 = &book;      // ok: many &
// let r3 = &mut book; // error while r1/r2 live
\`\`\`

### Exercise

Write functions that compute mid from \`&OrderBook\` fields (bid/ask) without taking ownership.`,
        starterCode: `struct Quote {
    bid: f64,
    ask: f64,
}

fn mid(q: &Quote) -> f64 {
    // TODO
    0.0
}

fn spread(q: &Quote) -> f64 {
    // TODO
    0.0
}

fn main() {
    let q = Quote { bid: 100.0, ask: 100.05 };
    println!("mid = {:.4}", mid(&q));
    println!("spread = {:.4}", spread(&q));
    // q still usable
    println!("bid still {}", q.bid);
}`,
        solution: `struct Quote {
    bid: f64,
    ask: f64,
}

fn mid(q: &Quote) -> f64 {
    (q.bid + q.ask) / 2.0
}

fn spread(q: &Quote) -> f64 {
    q.ask - q.bid
}

fn main() {
    let q = Quote { bid: 100.0, ask: 100.05 };
    println!("mid = {:.4}", mid(&q));
    println!("spread = {:.4}", spread(&q));
    println!("bid still {}", q.bid);
}`,
        challenge: "Add fn improve_bid(q: &mut Quote, by: f64) that increases bid.",
        tips: [
          "&T for read-only access",
          "&mut T for mutation — exclusive",
          "Structs are introduced fully in the next module",
        ],
      },
      {
        id: "m02-l03",
        slug: "slices",
        title: "Slices & Arrays",
        duration: 18,
        summary: "Arrays, slices, and iterating market data without copying.",
        content: `## Arrays and slices

\`\`\`rust
let prices = [100.0, 101.0, 99.5, 102.0];
let window: &[f64] = &prices[1..3]; // 101.0, 99.5
\`\`\`

A **slice** \`&[T]\` is a view: pointer + length. Perfect for rolling windows on price series.

## Iteration

\`\`\`rust
for p in prices.iter() {
    println!("{}", p);
}
\`\`\`

### Exercise

Given a price slice, compute simple moving average (SMA).`,
        starterCode: `fn sma(prices: &[f64]) -> f64 {
    // TODO: sum / len — handle empty
    0.0
}

fn main() {
    let closes = [10.0, 11.0, 12.0, 11.5, 13.0];
    println!("SMA = {:.4}", sma(&closes));
    println!("last 3 SMA = {:.4}", sma(&closes[2..]));
}`,
        solution: `fn sma(prices: &[f64]) -> f64 {
    if prices.is_empty() {
        return 0.0;
    }
    let sum: f64 = prices.iter().sum();
    sum / prices.len() as f64
}

fn main() {
    let closes = [10.0, 11.0, 12.0, 11.5, 13.0];
    println!("SMA = {:.4}", sma(&closes));
    println!("last 3 SMA = {:.4}", sma(&closes[2..]));
}`,
        challenge: "Write fn returns(prices: &[f64]) -> Vec<f64> of simple returns p[i]/p[i-1]-1.",
        tips: [
          "iter().sum() needs type annotation sometimes",
          "len() is usize — cast to f64 for division",
          "Slices prevent unnecessary Vec clones",
        ],
      },
    ],
  },
  {
    id: "m03",
    slug: "structs-enums",
    number: 3,
    title: "Structs, Enums & Pattern Matching",
    description: "Model orders, sides, and option types with the type system.",
    level: "Beginner",
    color: "#3d7a5a",
    lessons: [
      {
        id: "m03-l01",
        slug: "structs-impl",
        title: "Structs & impl Blocks",
        duration: 20,
        summary: "Define domain types: Order, Position, and methods.",
        content: `## Structs

\`\`\`rust
struct Order {
    ticker: String,
    qty: i64,
    limit: f64,
}
\`\`\`

## Methods

\`\`\`rust
impl Order {
    fn notional(&self) -> f64 {
        self.qty as f64 * self.limit
    }
    fn new(ticker: &str, qty: i64, limit: f64) -> Self {
        Self { ticker: ticker.to_string(), qty, limit }
    }
}
\`\`\`

- \`&self\` — read methods
- \`&mut self\` — mutate
- \`Self\` — constructor style

### Exercise

Build a \`Position\` with quantity and avg price; methods for market value and unrealized PnL.`,
        starterCode: `struct Position {
    qty: f64,
    avg_price: f64,
}

impl Position {
    fn new(qty: f64, avg_price: f64) -> Self {
        Self { qty, avg_price }
    }

    fn market_value(&self, mark: f64) -> f64 {
        // TODO
        0.0
    }

    fn unrealized_pnl(&self, mark: f64) -> f64 {
        // TODO
        0.0
    }
}

fn main() {
    let pos = Position::new(100.0, 50.0);
    let mark = 53.25;
    println!("MV  = {:.2}", pos.market_value(mark));
    println!("uPnL= {:.2}", pos.unrealized_pnl(mark));
}`,
        solution: `struct Position {
    qty: f64,
    avg_price: f64,
}

impl Position {
    fn new(qty: f64, avg_price: f64) -> Self {
        Self { qty, avg_price }
    }

    fn market_value(&self, mark: f64) -> f64 {
        self.qty * mark
    }

    fn unrealized_pnl(&self, mark: f64) -> f64 {
        self.qty * (mark - self.avg_price)
    }
}

fn main() {
    let pos = Position::new(100.0, 50.0);
    let mark = 53.25;
    println!("MV  = {:.2}", pos.market_value(mark));
    println!("uPnL= {:.2}", pos.unrealized_pnl(mark));
}`,
        challenge: "Add fn is_long(&self) -> bool and handle short positions (negative qty) correctly for PnL.",
        tips: [
          "Use Self in impl for constructors",
          "Field init shorthand: qty means qty: qty",
          "Derive Debug later for easy printing",
        ],
      },
      {
        id: "m03-l02",
        slug: "enums-match",
        title: "Enums & match",
        duration: 22,
        summary: "Side, OrderType, Option-like states — exhaustive matching.",
        content: `## Enums with data

\`\`\`rust
enum Side {
    Buy,
    Sell,
}

enum OrderType {
    Market,
    Limit(f64),
    Stop { trigger: f64, limit: f64 },
}
\`\`\`

## match is exhaustive

The compiler forces you to handle every variant — ideal for trading state machines.

\`\`\`rust
match order {
    OrderType::Market => ...,
    OrderType::Limit(px) => ...,
    OrderType::Stop { trigger, limit } => ...,
}
\`\`\`

### Exercise

Define Side and signed quantity helpers; match to print order descriptions.`,
        starterCode: `#[derive(Debug)]
enum Side {
    Buy,
    Sell,
}

fn signed_qty(side: &Side, qty: f64) -> f64 {
    // Buy => +qty, Sell => -qty
    0.0
}

fn describe(side: Side, qty: f64, limit: f64) -> String {
    // match and format
    String::new()
}

fn main() {
    println!("{}", describe(Side::Buy, 100.0, 150.0));
    println!("signed = {}", signed_qty(&Side::Sell, 50.0));
}`,
        solution: `#[derive(Debug)]
enum Side {
    Buy,
    Sell,
}

fn signed_qty(side: &Side, qty: f64) -> f64 {
    match side {
        Side::Buy => qty,
        Side::Sell => -qty,
    }
}

fn describe(side: Side, qty: f64, limit: f64) -> String {
    match side {
        Side::Buy => format!("BUY {} @ {:.2}", qty, limit),
        Side::Sell => format!("SELL {} @ {:.2}", qty, limit),
    }
}

fn main() {
    println!("{}", describe(Side::Buy, 100.0, 150.0));
    println!("signed = {}", signed_qty(&Side::Sell, 50.0));
}`,
        challenge: "Add enum TimeInForce { Day, Gtc, Ioc } and include it in describe.",
        tips: [
          "#[derive(Debug)] enables {:?} formatting",
          "match must be exhaustive",
          "if let is sugar for single-variant matches",
        ],
      },
      {
        id: "m03-l03",
        slug: "option-result",
        title: "Option & Result",
        duration: 25,
        summary: "Null-safety and error handling foundations with Option and Result.",
        content: `## Option<T>

\`Some(v)\` or \`None\` — no null pointers.

\`\`\`rust
fn last(prices: &[f64]) -> Option<f64> {
    prices.last().copied()
}
\`\`\`

## Result<T, E>

\`Ok(v)\` or \`Err(e)\` — recoverable errors.

\`\`\`rust
fn parse_price(s: &str) -> Result<f64, std::num::ParseFloatError> {
    s.parse()
}
\`\`\`

## Combinators

- \`map\`, \`and_then\`, \`unwrap_or\`, \`?\` operator (later)

### Exercise

Safely get a price from a map-like list and parse user input without panicking.`,
        starterCode: `fn find_price(ticker: &str) -> Option<f64> {
    let book = [("AAPL", 190.0), ("MSFT", 420.0), ("GOOG", 175.0)];
    for (t, p) in book {
        if t == ticker {
            return Some(p);
        }
    }
    None
}

fn main() {
    match find_price("MSFT") {
        Some(p) => println!("MSFT = {:.2}", p),
        None => println!("not found"),
    }

    let raw = "99.50";
    match raw.parse::<f64>() {
        Ok(p) => println!("parsed {}", p),
        Err(e) => println!("err {}", e),
    }

    // TODO: print find_price("IBM") with unwrap_or(0.0)
}`,
        solution: `fn find_price(ticker: &str) -> Option<f64> {
    let book = [("AAPL", 190.0), ("MSFT", 420.0), ("GOOG", 175.0)];
    for (t, p) in book {
        if t == ticker {
            return Some(p);
        }
    }
    None
}

fn main() {
    match find_price("MSFT") {
        Some(p) => println!("MSFT = {:.2}", p),
        None => println!("not found"),
    }

    let raw = "99.50";
    match raw.parse::<f64>() {
        Ok(p) => println!("parsed {}", p),
        Err(e) => println!("err {}", e),
    }

    let ibm = find_price("IBM").unwrap_or(0.0);
    println!("IBM or default = {}", ibm);
}`,
        challenge: "Write fn require_price(t: &str) -> Result<f64, String> that errs if missing.",
        tips: [
          "Prefer match / ? over unwrap in real systems",
          "unwrap is fine in examples and tests",
          "Option and Result are enums — same match skills apply",
        ],
      },
    ],
  },
  {
    id: "m04",
    slug: "collections-stl",
    number: 4,
    title: "Collections & the Standard Library",
    description: "Vec, HashMap, iterators, and std tools every quant uses daily.",
    level: "Intermediate",
    color: "#7a5a3d",
    lessons: [
      {
        id: "m04-l01",
        slug: "vec-iterators",
        title: "Vec & Iterators",
        duration: 22,
        summary: "Dynamic arrays, map/filter/fold, and price series transforms.",
        content: `## Vec<T>

Growable array — the workhorse collection.

\`\`\`rust
let mut xs = vec![1.0, 2.0, 3.0];
xs.push(4.0);
\`\`\`

## Iterator adapters

\`\`\`rust
let rets: Vec<f64> = prices.windows(2)
    .map(|w| w[1] / w[0] - 1.0)
    .collect();
\`\`\`

Zero-cost abstraction: iterators often optimize to the same code as hand loops.

### Exercise

From a price vector, compute log returns and their mean.`,
        starterCode: `fn log_returns(prices: &[f64]) -> Vec<f64> {
    // TODO: ln(p[i]/p[i-1]) using windows
    vec![]
}

fn mean(xs: &[f64]) -> f64 {
    if xs.is_empty() { return 0.0; }
    xs.iter().sum::<f64>() / xs.len() as f64
}

fn main() {
    let px = vec![100.0, 102.0, 101.0, 105.0, 104.0];
    let lr = log_returns(&px);
    println!("log returns: {:?}", lr);
    println!("mean: {:.6}", mean(&lr));
}`,
        solution: `fn log_returns(prices: &[f64]) -> Vec<f64> {
    prices
        .windows(2)
        .map(|w| (w[1] / w[0]).ln())
        .collect()
}

fn mean(xs: &[f64]) -> f64 {
    if xs.is_empty() {
        return 0.0;
    }
    xs.iter().sum::<f64>() / xs.len() as f64
}

fn main() {
    let px = vec![100.0, 102.0, 101.0, 105.0, 104.0];
    let lr = log_returns(&px);
    println!("log returns: {:?}", lr);
    println!("mean: {:.6}", mean(&lr));
}`,
        challenge: "Compute sample variance of log returns (divide by n-1).",
        tips: [
          "windows(2) gives overlapping pairs",
          "f64::ln is natural log",
          "collect() needs type inference or turbofish",
        ],
      },
      {
        id: "m04-l02",
        slug: "hashmap",
        title: "HashMap & BTreeMap",
        duration: 18,
        summary: "Portfolios, symbol → position maps, and ordered books.",
        content: `## HashMap

\`\`\`rust
use std::collections::HashMap;
let mut portfolio: HashMap<String, f64> = HashMap::new();
portfolio.insert("AAPL".into(), 100.0);
\`\`\`

## entry API

\`\`\`rust
*portfolio.entry("AAPL".into()).or_insert(0.0) += 10.0;
\`\`\`

## BTreeMap

Sorted keys — useful for price levels in an order book.

### Exercise

Aggregate fills into net positions per ticker.`,
        starterCode: `use std::collections::HashMap;

fn main() {
    // (ticker, signed_qty)
    let fills = vec![
        ("AAPL", 100.0),
        ("MSFT", 50.0),
        ("AAPL", -30.0),
        ("MSFT", 20.0),
        ("GOOG", 10.0),
    ];

    let mut positions: HashMap<&str, f64> = HashMap::new();

    // TODO: aggregate fills into positions

    for (t, q) in &positions {
        println!("{}: {}", t, q);
    }
}`,
        solution: `use std::collections::HashMap;

fn main() {
    let fills = vec![
        ("AAPL", 100.0),
        ("MSFT", 50.0),
        ("AAPL", -30.0),
        ("MSFT", 20.0),
        ("GOOG", 10.0),
    ];

    let mut positions: HashMap<&str, f64> = HashMap::new();

    for (ticker, qty) in fills {
        *positions.entry(ticker).or_insert(0.0) += qty;
    }

    for (t, q) in &positions {
        println!("{}: {}", t, q);
    }
}`,
        challenge: "Also track average price per ticker from (ticker, qty, price) fills.",
        tips: [
          "entry API avoids double lookups",
          "HashMap key order is random — sort if printing stably",
          "BTreeMap for sorted tickers or price levels",
        ],
      },
      {
        id: "m04-l03",
        slug: "std-tools",
        title: "std Essentials",
        duration: 16,
        summary: "String formatting, Duration, env, and useful traits from std.",
        content: `## Formatting

\`\`\`rust
println!("px={:.4} σ={:.2e}", 100.12345, 0.00012);
\`\`\`

## Useful std pieces

- \`std::cmp::{min, max}\`
- \`f64\` methods: \`abs\`, \`sqrt\`, \`sin\`, \`exp\`, \`ln\`
- \`std::f64::consts::{PI, E}\`

For this course we stay in pure Rust so the online runner works; later you'll use crates like \`chrono\`, \`serde\`, \`ndarray\`.

### Exercise

Implement Black-Scholes d1 helper pieces with std math (full BS later).`,
        starterCode: `fn d1(s: f64, k: f64, r: f64, sigma: f64, t: f64) -> f64 {
    // (ln(S/K) + (r + σ²/2) t) / (σ √t)
    0.0
}

fn main() {
    let s = 100.0;
    let k = 100.0;
    let r = 0.05;
    let sigma = 0.2;
    let t = 1.0;
    println!("d1 = {:.6}", d1(s, k, r, sigma, t));
}`,
        solution: `fn d1(s: f64, k: f64, r: f64, sigma: f64, t: f64) -> f64 {
    let vol_sqrt_t = sigma * t.sqrt();
    ((s / k).ln() + (r + 0.5 * sigma * sigma) * t) / vol_sqrt_t
}

fn main() {
    let s = 100.0;
    let k = 100.0;
    let r = 0.05;
    let sigma = 0.2;
    let t = 1.0;
    println!("d1 = {:.6}", d1(s, k, r, sigma, t));
}`,
        challenge: "Implement d2 = d1 - sigma*sqrt(t) and print both.",
        tips: [
          "Guard t>0 and sigma>0 in production code",
          "std math is enough for many quant kernels",
          "External crates speed up linear algebra later",
        ],
      },
    ],
  },
  {
    id: "m05",
    slug: "errors-traits",
    number: 5,
    title: "Error Handling, Traits & Generics",
    description: "Production-grade errors, trait bounds, and generic numeric code.",
    level: "Intermediate",
    color: "#6b4a8a",
    lessons: [
      {
        id: "m05-l01",
        slug: "error-handling",
        title: "Robust Error Handling",
        duration: 20,
        summary: "?, custom errors, and never panic in pricing paths.",
        content: `## The ? operator

\`\`\`rust
fn parse_pair(s: &str) -> Result<(f64, f64), String> {
    let mut parts = s.split(',');
    let a = parts.next().ok_or("missing a")?.parse().map_err(|e| format!("{e}"))?;
    let b = parts.next().ok_or("missing b")?.parse().map_err(|e| format!("{e}"))?;
    Ok((a, b))
}
\`\`\`

## Design rule for quant systems

- **Library / pricing code**: return \`Result\`
- **Boundaries** (CLI, HTTP): convert to logs / status codes
- **Panics**: only for bugs / invariant violations

### Exercise

Validate positive inputs for a vol calculator.`,
        starterCode: `fn annualized_vol(daily_std: f64, trading_days: f64) -> Result<f64, String> {
    // reject non-positive inputs; else daily_std * sqrt(trading_days)
    Ok(0.0)
}

fn main() {
    for (s, d) in [(0.01, 252.0), (-0.1, 252.0), (0.01, 0.0)] {
        match annualized_vol(s, d) {
            Ok(v) => println!("vol = {:.4}", v),
            Err(e) => println!("error: {}", e),
        }
    }
}`,
        solution: `fn annualized_vol(daily_std: f64, trading_days: f64) -> Result<f64, String> {
    if daily_std < 0.0 {
        return Err("daily_std must be >= 0".into());
    }
    if trading_days <= 0.0 {
        return Err("trading_days must be > 0".into());
    }
    Ok(daily_std * trading_days.sqrt())
}

fn main() {
    for (s, d) in [(0.01, 252.0), (-0.1, 252.0), (0.01, 0.0)] {
        match annualized_vol(s, d) {
            Ok(v) => println!("vol = {:.4}", v),
            Err(e) => println!("error: {}", e),
        }
    }
}`,
        challenge: "Return a custom enum PricingError instead of String.",
        tips: [
          "map_err converts error types",
          "ok_or turns Option into Result",
          "thiserror/anyhow are popular crates offline",
        ],
      },
      {
        id: "m05-l02",
        slug: "traits-generics",
        title: "Traits & Generics",
        duration: 24,
        summary: "Shared behavior, trait bounds, and generic payoff functions.",
        content: `## Traits

\`\`\`rust
trait Payoff {
    fn payoff(&self, spot: f64) -> f64;
}
\`\`\`

## Generics

\`\`\`rust
fn total_payoff<P: Payoff>(contracts: &[P], spot: f64) -> f64 {
    contracts.iter().map(|c| c.payoff(spot)).sum()
}
\`\`\`

Common std traits: \`Clone\`, \`Debug\`, \`Default\`, \`PartialEq\`, \`Ord\`, \`Iterator\`.

### Exercise

Implement Call and Put payoffs behind a trait.`,
        starterCode: `trait Payoff {
    fn payoff(&self, spot: f64) -> f64;
}

struct Call { strike: f64 }
struct Put { strike: f64 }

impl Payoff for Call {
    fn payoff(&self, spot: f64) -> f64 {
        // max(S-K, 0)
        0.0
    }
}

impl Payoff for Put {
    fn payoff(&self, spot: f64) -> f64 {
        // max(K-S, 0)
        0.0
    }
}

fn main() {
    let c = Call { strike: 100.0 };
    let p = Put { strike: 100.0 };
    for s in [90.0, 100.0, 110.0] {
        println!("S={} call={:.2} put={:.2}", s, c.payoff(s), p.payoff(s));
    }
}`,
        solution: `trait Payoff {
    fn payoff(&self, spot: f64) -> f64;
}

struct Call { strike: f64 }
struct Put { strike: f64 }

impl Payoff for Call {
    fn payoff(&self, spot: f64) -> f64 {
        (spot - self.strike).max(0.0)
    }
}

impl Payoff for Put {
    fn payoff(&self, spot: f64) -> f64 {
        (self.strike - spot).max(0.0)
    }
}

fn main() {
    let c = Call { strike: 100.0 };
    let p = Put { strike: 100.0 };
    for s in [90.0, 100.0, 110.0] {
        println!("S={} call={:.2} put={:.2}", s, c.payoff(s), p.payoff(s));
    }
}`,
        challenge: "Add struct DigitalCall { strike: f64, cash: f64 } implementing Payoff.",
        tips: [
          "max is a method on f64",
          "Trait objects (dyn Payoff) for heterogeneous lists",
          "Generics monomorphize — fast at runtime",
        ],
      },
      {
        id: "m05-l03",
        slug: "lifetimes-intro",
        title: "Lifetimes Introduction",
        duration: 20,
        summary: "Why lifetimes exist and how to read 'a in APIs.",
        content: `## The problem

References must not outlive the data they point to. Lifetimes teach the compiler that relationship.

\`\`\`rust
fn longest<'a>(x: &'a str, y: &'a str) -> &'a str {
    if x.len() >= y.len() { x } else { y }
}
\`\`\`

## Lifetime elision

Many functions need no annotations — the compiler applies rules. You'll annotate when returning references tied to inputs.

### Exercise

Return a reference to the larger of two price samples (by value comparison).`,
        starterCode: `fn higher<'a>(a: &'a f64, b: &'a f64) -> &'a f64 {
    // TODO
    a
}

fn main() {
    let x = 100.5;
    let y = 101.2;
    let h = higher(&x, &y);
    println!("higher = {}", h);
}`,
        solution: `fn higher<'a>(a: &'a f64, b: &'a f64) -> &'a f64 {
    if *a >= *b { a } else { b }
}

fn main() {
    let x = 100.5;
    let y = 101.2;
    let h = higher(&x, &y);
    println!("higher = {}", h);
}`,
        challenge: "Write fn first_positive(xs: &[f64]) -> Option<&f64>.",
        tips: [
          "Lifetimes don't change runtime — compile-time only",
          "Start without annotations; add when compiler asks",
          "Owned data (String, Vec) avoids many lifetime issues",
        ],
      },
    ],
  },
  {
    id: "m06",
    slug: "concurrency",
    number: 6,
    title: "Concurrency & Performance",
    description: "Threads, channels, sharing state, and thinking in parallel Monte Carlo.",
    level: "Advanced",
    color: "#8a3a4a",
    lessons: [
      {
        id: "m06-l01",
        slug: "threads-channels",
        title: "Threads & Channels",
        duration: 22,
        summary: "std::thread and mpsc for fan-out work like MC paths.",
        content: `## Spawn work

\`\`\`rust
use std::thread;
let handle = thread::spawn(|| {
    // work
    42
});
let v = handle.join().unwrap();
\`\`\`

## Channels

\`\`\`rust
use std::sync::mpsc;
let (tx, rx) = mpsc::channel();
tx.send(1).unwrap();
let n = rx.recv().unwrap();
\`\`\`

### Exercise

Spawn several threads that each compute a partial sum; collect via channel.`,
        starterCode: `use std::thread;
use std::sync::mpsc;

fn main() {
    let (tx, rx) = mpsc::channel();
    let chunks = vec![
        vec![1.0, 2.0, 3.0],
        vec![4.0, 5.0],
        vec![6.0, 7.0, 8.0],
    ];

    for chunk in chunks {
        let tx = tx.clone();
        thread::spawn(move || {
            let sum: f64 = chunk.iter().sum();
            tx.send(sum).unwrap();
        });
    }
    drop(tx); // close so rx ends

    let total: f64 = rx.iter().sum();
    println!("total = {}", total);
}`,
        solution: `use std::thread;
use std::sync::mpsc;

fn main() {
    let (tx, rx) = mpsc::channel();
    let chunks = vec![
        vec![1.0, 2.0, 3.0],
        vec![4.0, 5.0],
        vec![6.0, 7.0, 8.0],
    ];

    for chunk in chunks {
        let tx = tx.clone();
        thread::spawn(move || {
            let sum: f64 = chunk.iter().sum();
            tx.send(sum).unwrap();
        });
    }
    drop(tx);

    let total: f64 = rx.iter().sum();
    println!("total = {}", total); // 36
}`,
        challenge: "Parallelize sum of squares instead of sum.",
        tips: [
          "move closures take ownership into the thread",
          "Clone the Sender for each worker",
          "drop the original tx so receivers finish",
        ],
      },
      {
        id: "m06-l02",
        slug: "mutex-arc",
        title: "Mutex, Arc & Shared State",
        duration: 20,
        summary: "Safe shared mutation across threads.",
        content: `## Arc<Mutex<T>>

- \`Arc\` — atomic reference counted shared ownership
- \`Mutex\` — mutual exclusion lock

\`\`\`rust
use std::sync::{Arc, Mutex};
let counter = Arc::new(Mutex::new(0));
\`\`\`

Prefer **message passing** (channels) when you can; use locks when shared state is simpler.

### Exercise

Many threads push samples into a shared Vec.`,
        starterCode: `use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let data = Arc::new(Mutex::new(Vec::new()));
    let mut handles = vec![];

    for i in 0..5 {
        let data = Arc::clone(&data);
        handles.push(thread::spawn(move || {
            let sample = i as f64 * 0.1;
            data.lock().unwrap().push(sample);
        }));
    }

    for h in handles {
        h.join().unwrap();
    }

    let v = data.lock().unwrap();
    println!("samples: {:?}", *v);
}`,
        solution: `use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let data = Arc::new(Mutex::new(Vec::new()));
    let mut handles = vec![];

    for i in 0..5 {
        let data = Arc::clone(&data);
        handles.push(thread::spawn(move || {
            let sample = i as f64 * 0.1;
            data.lock().unwrap().push(sample);
        }));
    }

    for h in handles {
        h.join().unwrap();
    }

    let v = data.lock().unwrap();
    println!("samples: {:?}", *v);
}`,
        challenge: "Also maintain a shared running sum in a second Mutex<f64>.",
        tips: [
          "Keep critical sections short",
          "Poisoned mutex means a thread panicked while holding the lock",
          "rayon crate for data-parallel iterators offline",
        ],
      },
      {
        id: "m06-l03",
        slug: "performance-tips",
        title: "Performance Mindset",
        duration: 15,
        summary: "Profiling instincts, allocations, and numerical care.",
        content: `## Quant performance checklist

1. **Algorithm first** — O(n) vs O(n²) beats micro-opts
2. **Avoid allocations** in hot loops — reuse buffers
3. **Prefer iterators** — often auto-vectorize
4. **Release builds** — \`cargo run --release\` (10–100× vs debug)
5. **Careful with locks** — don't serialize your Monte Carlo
6. **f64 is fine** until you need decimal/fixed-point for cash

## Online playground note

The playground runs in debug-like constraints and can't use most crates. Locally you'll use \`criterion\` benches, \`rayon\`, \`ndarray\`, etc.

### Exercise

Compare a naive sum loop vs iterator sum (same result; habit building).`,
        starterCode: `fn sum_loop(xs: &[f64]) -> f64 {
    let mut s = 0.0;
    for &x in xs {
        s += x;
    }
    s
}

fn sum_iter(xs: &[f64]) -> f64 {
    xs.iter().sum()
}

fn main() {
    let xs: Vec<f64> = (0..1000).map(|i| i as f64 * 0.001).collect();
    println!("loop {}", sum_loop(&xs));
    println!("iter {}", sum_iter(&xs));
}`,
        solution: `fn sum_loop(xs: &[f64]) -> f64 {
    let mut s = 0.0;
    for &x in xs {
        s += x;
    }
    s
}

fn sum_iter(xs: &[f64]) -> f64 {
    xs.iter().sum()
}

fn main() {
    let xs: Vec<f64> = (0..1000).map(|i| i as f64 * 0.001).collect();
    println!("loop {}", sum_loop(&xs));
    println!("iter {}", sum_iter(&xs));
}`,
        challenge: "Preallocate with Vec::with_capacity when building a large series.",
        tips: [
          "Measure before optimizing",
          "Cache-friendly layouts matter for large books",
          "SIMD crates exist for production engines",
        ],
      },
    ],
  },
  {
    id: "m07",
    slug: "ecosystem",
    number: 7,
    title: "Rust Ecosystem for Quants",
    description: "Key crates: serde, rayon, ndarray, polars, chrono — and how to structure projects.",
    level: "Advanced",
    color: "#3d6a7a",
    lessons: [
      {
        id: "m07-l01",
        slug: "cargo-crates",
        title: "Cargo, Crates & Modules",
        duration: 18,
        summary: "Project layout, modules, and the crates you'll install locally.",
        content: `## Local project sketch

\`\`\`text
quant-lab/
  Cargo.toml
  src/
    main.rs
    lib.rs
    bs.rs
    mc.rs
\`\`\`

\`\`\`toml
[dependencies]
serde = { version = "1", features = ["derive"] }
serde_json = "1"
rayon = "1"
ndarray = "0.16"
\`\`\`

## Modules

\`\`\`rust
mod bs;
use bs::black_scholes_call;
\`\`\`

## Crates map

| Crate | Role |
|-------|------|
| serde | JSON/CSV config & market data |
| rayon | parallel iterators |
| ndarray | n-dimensional arrays |
| nalgebra | linear algebra |
| polars | dataframes |
| chrono | timestamps |
| rand / rand_distr | RNG & distributions |
| plotters | charts |
| tokio | async market data |

### Exercise (playground)

Simulate a tiny module split with inline modules and a pricing call.`,
        starterCode: `mod stats {
    pub fn mean(xs: &[f64]) -> f64 {
        if xs.is_empty() { return 0.0; }
        xs.iter().sum::<f64>() / xs.len() as f64
    }

    pub fn variance(xs: &[f64]) -> f64 {
        let m = mean(xs);
        if xs.len() < 2 { return 0.0; }
        let s: f64 = xs.iter().map(|x| (x - m).powi(2)).sum();
        s / (xs.len() as f64 - 1.0)
    }
}

fn main() {
    let rets = [0.01, -0.02, 0.015, 0.0, 0.005];
    println!("mean = {:.6}", stats::mean(&rets));
    println!("var  = {:.6}", stats::variance(&rets));
}`,
        solution: `mod stats {
    pub fn mean(xs: &[f64]) -> f64 {
        if xs.is_empty() {
            return 0.0;
        }
        xs.iter().sum::<f64>() / xs.len() as f64
    }

    pub fn variance(xs: &[f64]) -> f64 {
        let m = mean(xs);
        if xs.len() < 2 {
            return 0.0;
        }
        let s: f64 = xs.iter().map(|x| (x - m).powi(2)).sum();
        s / (xs.len() as f64 - 1.0)
    }
}

fn main() {
    let rets = [0.01, -0.02, 0.015, 0.0, 0.005];
    println!("mean = {:.6}", stats::mean(&rets));
    println!("var  = {:.6}", stats::variance(&rets));
}`,
        challenge: "Add stats::std_dev and print annualized vol * sqrt(252).",
        tips: [
          "pub makes items visible outside the module",
          "Workspaces scale multi-crate monorepos",
          "Playground has almost no external crates",
        ],
      },
      {
        id: "m07-l02",
        slug: "serde-json-shape",
        title: "Data Shapes & Serialization Mindset",
        duration: 16,
        summary: "Model market ticks and configs as structs (serde patterns without the crate).",
        content: `## Why serde matters

Production systems speak JSON/CSV/MessagePack. With serde:

\`\`\`rust
#[derive(Serialize, Deserialize)]
struct Tick {
    ts: i64,
    symbol: String,
    bid: f64,
    ask: f64,
}
\`\`\`

In the playground we **simulate** parsing by hand to learn the data model.

### Exercise

Parse a simple CSV line into a Tick struct.`,
        starterCode: `#[derive(Debug)]
struct Tick {
    symbol: String,
    bid: f64,
    ask: f64,
}

fn parse_tick(line: &str) -> Result<Tick, String> {
    // format: SYMBOL,bid,ask
    Err("todo".into())
}

fn main() {
    let lines = ["AAPL,190.1,190.2", "MSFT,420.5,420.7", "badrow"];
    for line in lines {
        match parse_tick(line) {
            Ok(t) => println!("{:?}", t),
            Err(e) => println!("err: {}", e),
        }
    }
}`,
        solution: `#[derive(Debug)]
struct Tick {
    symbol: String,
    bid: f64,
    ask: f64,
}

fn parse_tick(line: &str) -> Result<Tick, String> {
    let mut parts = line.split(',');
    let symbol = parts
        .next()
        .ok_or("missing symbol")?
        .trim()
        .to_string();
    let bid: f64 = parts
        .next()
        .ok_or("missing bid")?
        .parse()
        .map_err(|e| format!("bid: {e}"))?;
    let ask: f64 = parts
        .next()
        .ok_or("missing ask")?
        .parse()
        .map_err(|e| format!("ask: {e}"))?;
    Ok(Tick { symbol, bid, ask })
}

fn main() {
    let lines = ["AAPL,190.1,190.2", "MSFT,420.5,420.7", "badrow"];
    for line in lines {
        match parse_tick(line) {
            Ok(t) => println!("{:?}", t),
            Err(e) => println!("err: {}", e),
        }
    }
}`,
        challenge: "Reject ticks where ask < bid.",
        tips: [
          "Validate at the boundary",
          "Keep domain structs separate from wire formats when they diverge",
          "Locally: serde + csv or serde_json",
        ],
      },
      {
        id: "m07-l03",
        slug: "testing",
        title: "Testing Quant Code",
        duration: 18,
        summary: "#[test], approx equality, and property-style checks for payoffs.",
        content: `## Unit tests

\`\`\`rust
#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn call_atm_positive_time_value() { ... }
}
\`\`\`

## Float comparisons

Never use \`==\` on computed floats. Use absolute/relative epsilon:

\`\`\`rust
fn approx(a: f64, b: f64, eps: f64) -> bool {
    (a - b).abs() < eps
}
\`\`\`

### Exercise

Write testable put-call parity for undiscounted digital cash-or-nothing style checks on vanilla payoffs: C - P = S - K at expiry (forward parity simplified).`,
        starterCode: `fn call_payoff(s: f64, k: f64) -> f64 { (s - k).max(0.0) }
fn put_payoff(s: f64, k: f64) -> f64 { (k - s).max(0.0) }

fn approx(a: f64, b: f64, eps: f64) -> bool {
    (a - b).abs() < eps
}

fn main() {
    // Put-call parity at expiry: C - P = S - K
    let k = 100.0;
    for s in [80.0, 100.0, 120.0] {
        let lhs = call_payoff(s, k) - put_payoff(s, k);
        let rhs = s - k;
        println!("S={} lhs={:.4} rhs={:.4} ok={}", s, lhs, rhs, approx(lhs, rhs, 1e-12));
    }
}`,
        solution: `fn call_payoff(s: f64, k: f64) -> f64 {
    (s - k).max(0.0)
}
fn put_payoff(s: f64, k: f64) -> f64 {
    (k - s).max(0.0)
}

fn approx(a: f64, b: f64, eps: f64) -> bool {
    (a - b).abs() < eps
}

fn main() {
    let k = 100.0;
    for s in [80.0, 100.0, 120.0] {
        let lhs = call_payoff(s, k) - put_payoff(s, k);
        let rhs = s - k;
        println!(
            "S={} lhs={:.4} rhs={:.4} ok={}",
            s,
            lhs,
            rhs,
            approx(lhs, rhs, 1e-12)
        );
    }
}`,
        challenge: "Property: call_payoff always >= 0 for all sampled spots.",
        tips: [
          "cargo test runs #[test] functions",
          "proptest crate for property tests locally",
          "Snapshot known BS values as regression fixtures",
        ],
      },
    ],
  },
  {
    id: "m08",
    slug: "quant-math",
    number: 8,
    title: "Quant Math Foundations",
    description: "Returns, volatility, correlation, distributions, and random numbers in pure Rust.",
    level: "Quant",
    color: "#2a6b5a",
    lessons: [
      {
        id: "m08-l01",
        slug: "returns-vol",
        title: "Returns & Realized Volatility",
        duration: 25,
        summary: "Simple vs log returns, realized vol, annualization.",
        content: `## Returns

- Simple: \( R_t = P_t / P_{t-1} - 1 \)
- Log: \( r_t = \\ln(P_t / P_{t-1}) \)

Log returns add over time; preferred in continuous models.

## Realized volatility

Sample std dev of returns, annualized:

\[
\\sigma_{ann} = \\mathrm{std}(r) \\times \\sqrt{252}
\]

### Exercise

Implement the full pipeline from prices → log returns → annualized vol.`,
        starterCode: `fn log_returns(prices: &[f64]) -> Vec<f64> {
    prices.windows(2).map(|w| (w[1] / w[0]).ln()).collect()
}

fn std_sample(xs: &[f64]) -> f64 {
    // TODO sample std (n-1)
    0.0
}

fn ann_vol(prices: &[f64], trading_days: f64) -> f64 {
    // TODO
    0.0
}

fn main() {
    let px = vec![100.0, 101.0, 99.5, 102.0, 103.5, 101.0, 104.0];
    println!("ann vol = {:.4}", ann_vol(&px, 252.0));
}`,
        solution: `fn log_returns(prices: &[f64]) -> Vec<f64> {
    prices.windows(2).map(|w| (w[1] / w[0]).ln()).collect()
}

fn std_sample(xs: &[f64]) -> f64 {
    let n = xs.len();
    if n < 2 {
        return 0.0;
    }
    let mean = xs.iter().sum::<f64>() / n as f64;
    let var = xs.iter().map(|x| (x - mean).powi(2)).sum::<f64>() / (n as f64 - 1.0);
    var.sqrt()
}

fn ann_vol(prices: &[f64], trading_days: f64) -> f64 {
    let r = log_returns(prices);
    std_sample(&r) * trading_days.sqrt()
}

fn main() {
    let px = vec![100.0, 101.0, 99.5, 102.0, 103.5, 101.0, 104.0];
    println!("ann vol = {:.4}", ann_vol(&px, 252.0));
}`,
        challenge: "Compute rolling 3-period realized vol series.",
        tips: [
          "252 is US equity convention — futures may use 252 or 365",
          "Use population vs sample std consciously",
          "Clean prices for corporate actions in real data",
        ],
      },
      {
        id: "m08-l02",
        slug: "correlation-cov",
        title: "Covariance & Correlation",
        duration: 22,
        summary: "Portfolio risk building blocks between two series.",
        content: `## Formulas

\[
\\mathrm{Cov}(x,y) = \\frac{1}{n-1}\\sum (x_i-\\bar x)(y_i-\\bar y)
\]

\[
\\rho = \\frac{\\mathrm{Cov}(x,y)}{\\sigma_x \\sigma_y}
\]

### Exercise

Compute correlation between two aligned return series.`,
        starterCode: `fn mean(xs: &[f64]) -> f64 {
    xs.iter().sum::<f64>() / xs.len() as f64
}

fn cov(xs: &[f64], ys: &[f64]) -> f64 {
    // TODO assert same len
    0.0
}

fn corr(xs: &[f64], ys: &[f64]) -> f64 {
    0.0
}

fn main() {
    let a = [0.01, 0.02, -0.01, 0.015, -0.005];
    let b = [0.008, 0.018, -0.012, 0.01, 0.0];
    println!("cov  = {:.8}", cov(&a, &b));
    println!("corr = {:.6}", corr(&a, &b));
}`,
        solution: `fn mean(xs: &[f64]) -> f64 {
    xs.iter().sum::<f64>() / xs.len() as f64
}

fn std_sample(xs: &[f64]) -> f64 {
    let n = xs.len() as f64;
    let m = mean(xs);
    let v = xs.iter().map(|x| (x - m).powi(2)).sum::<f64>() / (n - 1.0);
    v.sqrt()
}

fn cov(xs: &[f64], ys: &[f64]) -> f64 {
    assert_eq!(xs.len(), ys.len());
    let n = xs.len();
    if n < 2 {
        return 0.0;
    }
    let mx = mean(xs);
    let my = mean(ys);
    xs.iter()
        .zip(ys.iter())
        .map(|(x, y)| (x - mx) * (y - my))
        .sum::<f64>()
        / (n as f64 - 1.0)
}

fn corr(xs: &[f64], ys: &[f64]) -> f64 {
    let c = cov(xs, ys);
    let d = std_sample(xs) * std_sample(ys);
    if d == 0.0 {
        0.0
    } else {
        c / d
    }
}

fn main() {
    let a = [0.01, 0.02, -0.01, 0.015, -0.005];
    let b = [0.008, 0.018, -0.012, 0.01, 0.0];
    println!("cov  = {:.8}", cov(&a, &b));
    println!("corr = {:.6}", corr(&a, &b));
}`,
        challenge: "Build a 2x2 correlation matrix printer for three assets (pairwise).",
        tips: [
          "zip pairs iterators",
          "Watch division by zero when vol is 0",
          "For many assets use ndarray offline",
        ],
      },
      {
        id: "m08-l03",
        slug: "rng-normal",
        title: "Random Numbers & Normals",
        duration: 25,
        summary: "LCG + Box-Muller — enough for teaching Monte Carlo without crates.",
        content: `## Why RNG matters

Monte Carlo needs reproducible streams. Production uses \`rand\` + \`rand_distr\`; here we build a tiny educational RNG.

## Box–Muller

From U1,U2 ~ Uniform(0,1):

\[
Z0 = \\sqrt{-2\\ln U1}\\,\\cos(2\\pi U2)
\]

### Exercise

Implement a seedable LCG and Box-Muller; sample mean ≈ 0, std ≈ 1.`,
        starterCode: `struct Lcg {
    state: u64,
}

impl Lcg {
    fn new(seed: u64) -> Self {
        Self { state: seed.max(1) }
    }

    fn next_u64(&mut self) -> u64 {
        // Numerical Recipes LCG
        self.state = self.state.wrapping_mul(1664525).wrapping_add(1013904223);
        self.state
    }

    fn next_f64(&mut self) -> f64 {
        // TODO: map to (0,1)
        0.5
    }
}

fn box_muller(rng: &mut Lcg) -> (f64, f64) {
    // TODO
    (0.0, 0.0)
}

fn main() {
    let mut rng = Lcg::new(42);
    let n = 10_000;
    let mut xs = Vec::with_capacity(n);
    for _ in 0..n / 2 {
        let (a, b) = box_muller(&mut rng);
        xs.push(a);
        xs.push(b);
    }
    let mean = xs.iter().sum::<f64>() / xs.len() as f64;
    let var = xs.iter().map(|x| (x - mean).powi(2)).sum::<f64>() / xs.len() as f64;
    println!("mean≈{:.4} std≈{:.4}", mean, var.sqrt());
}`,
        solution: `struct Lcg {
    state: u64,
}

impl Lcg {
    fn new(seed: u64) -> Self {
        Self { state: seed.max(1) }
    }

    fn next_u64(&mut self) -> u64 {
        self.state = self.state.wrapping_mul(1664525).wrapping_add(1013904223);
        self.state
    }

    fn next_f64(&mut self) -> f64 {
        let x = self.next_u64() as f64 / (u64::MAX as f64);
        // avoid 0 for ln
        x.max(f64::EPSILON).min(1.0 - f64::EPSILON)
    }
}

fn box_muller(rng: &mut Lcg) -> (f64, f64) {
    let u1 = rng.next_f64();
    let u2 = rng.next_f64();
    let r = (-2.0 * u1.ln()).sqrt();
    let theta = 2.0 * std::f64::consts::PI * u2;
    (r * theta.cos(), r * theta.sin())
}

fn main() {
    let mut rng = Lcg::new(42);
    let n = 10_000;
    let mut xs = Vec::with_capacity(n);
    for _ in 0..n / 2 {
        let (a, b) = box_muller(&mut rng);
        xs.push(a);
        xs.push(b);
    }
    let mean = xs.iter().sum::<f64>() / xs.len() as f64;
    let var = xs.iter().map(|x| (x - mean).powi(2)).sum::<f64>() / xs.len() as f64;
    println!("mean≈{:.4} std≈{:.4}", mean, var.sqrt());
}`,
        challenge: "Generate 5,000 lognormal spots S*exp((r-0.5sig^2)t + sig*sqrt(t)*Z).",
        tips: [
          "wrapping_* prevents overflow panics",
          "Same seed => same path — good for tests",
          "Production: rand_chacha for quality streams",
        ],
      },
    ],
  },
  {
    id: "m09",
    slug: "derivatives",
    number: 9,
    title: "Derivatives Pricing in Rust",
    description: "Black-Scholes, Greeks, binomial trees — pure Rust implementations.",
    level: "Quant",
    color: "#8a5a2a",
    lessons: [
      {
        id: "m09-l01",
        slug: "norm-cdf",
        title: "Normal CDF Approximation",
        duration: 20,
        summary: "Abramowitz & Stegun Φ(x) for Black-Scholes without special crates.",
        content: `## Standard normal CDF

Black-Scholes needs \( N(x) = \\Phi(x) \). We'll use a rational approximation (good to ~1e-5).

### Exercise

Implement \`norm_cdf\` and verify known values: Φ(0)=0.5, Φ(1.96)≈0.975.`,
        starterCode: `fn norm_cdf(x: f64) -> f64 {
    // Abramowitz & Stegun 26.2.17 approximation
    // TODO
    0.5
}

fn main() {
    for x in [-2.0, -1.0, 0.0, 1.0, 1.96, 2.0] {
        println!("N({:.2}) = {:.6}", x, norm_cdf(x));
    }
}`,
        solution: `fn norm_cdf(x: f64) -> f64 {
    // constants
    let b1 = 0.319381530;
    let b2 = -0.356563782;
    let b3 = 1.781477937;
    let b4 = -1.821255978;
    let b5 = 1.330274429;
    let p = 0.2316419;
    let c = 0.39894228; // 1/sqrt(2pi)

    let t = 1.0 / (1.0 + p * x.abs());
    let poly = ((((b5 * t + b4) * t + b3) * t + b2) * t + b1) * t;
    let pdf = c * (-x * x / 2.0).exp();
    if x >= 0.0 {
        1.0 - pdf * poly
    } else {
        pdf * poly
    }
}

fn main() {
    for x in [-2.0, -1.0, 0.0, 1.0, 1.96, 2.0] {
        println!("N({:.2}) = {:.6}", x, norm_cdf(x));
    }
}`,
        challenge: "Implement a rough norm_pdf and print both for x in -3..=3.",
        tips: [
          "Handle negative x via symmetry",
          "This approx is fine for teaching",
          "libm / special crates for production precision",
        ],
      },
      {
        id: "m09-l02",
        slug: "black-scholes",
        title: "Black-Scholes Closed Form",
        duration: 28,
        summary: "European call and put prices in pure Rust.",
        content: `## Formulas

\[
d_1 = \\frac{\\ln(S/K)+(r+\\sigma^2/2)T}{\\sigma\\sqrt{T}},\\quad d_2 = d_1 - \\sigma\\sqrt{T}
\]

\[
C = S N(d_1) - K e^{-rT} N(d_2)
\]

\[
P = K e^{-rT} N(-d_2) - S N(-d_1)
\]

### Exercise

Price ATM 1Y option with σ=20%, r=5%, S=K=100.`,
        starterCode: `fn norm_cdf(x: f64) -> f64 {
    let b1 = 0.319381530;
    let b2 = -0.356563782;
    let b3 = 1.781477937;
    let b4 = -1.821255978;
    let b5 = 1.330274429;
    let p = 0.2316419;
    let c = 0.39894228;
    let t = 1.0 / (1.0 + p * x.abs());
    let poly = ((((b5 * t + b4) * t + b3) * t + b2) * t + b1) * t;
    let pdf = c * (-x * x / 2.0).exp();
    if x >= 0.0 { 1.0 - pdf * poly } else { pdf * poly }
}

fn bs_call(s: f64, k: f64, r: f64, sigma: f64, t: f64) -> f64 {
    // TODO
    0.0
}

fn bs_put(s: f64, k: f64, r: f64, sigma: f64, t: f64) -> f64 {
    // TODO
    0.0
}

fn main() {
    let (s, k, r, sig, t) = (100.0, 100.0, 0.05, 0.2, 1.0);
    println!("call ≈ {:.4}", bs_call(s, k, r, sig, t)); // ~10.45
    println!("put  ≈ {:.4}", bs_put(s, k, r, sig, t));  // ~5.57
}`,
        solution: `fn norm_cdf(x: f64) -> f64 {
    let b1 = 0.319381530;
    let b2 = -0.356563782;
    let b3 = 1.781477937;
    let b4 = -1.821255978;
    let b5 = 1.330274429;
    let p = 0.2316419;
    let c = 0.39894228;
    let t = 1.0 / (1.0 + p * x.abs());
    let poly = ((((b5 * t + b4) * t + b3) * t + b2) * t + b1) * t;
    let pdf = c * (-x * x / 2.0).exp();
    if x >= 0.0 {
        1.0 - pdf * poly
    } else {
        pdf * poly
    }
}

fn d1_d2(s: f64, k: f64, r: f64, sigma: f64, t: f64) -> (f64, f64) {
    let sqrt_t = t.sqrt();
    let d1 = ((s / k).ln() + (r + 0.5 * sigma * sigma) * t) / (sigma * sqrt_t);
    let d2 = d1 - sigma * sqrt_t;
    (d1, d2)
}

fn bs_call(s: f64, k: f64, r: f64, sigma: f64, t: f64) -> f64 {
    if t <= 0.0 {
        return (s - k).max(0.0);
    }
    let (d1, d2) = d1_d2(s, k, r, sigma, t);
    s * norm_cdf(d1) - k * (-r * t).exp() * norm_cdf(d2)
}

fn bs_put(s: f64, k: f64, r: f64, sigma: f64, t: f64) -> f64 {
    if t <= 0.0 {
        return (k - s).max(0.0);
    }
    let (d1, d2) = d1_d2(s, k, r, sigma, t);
    k * (-r * t).exp() * norm_cdf(-d2) - s * norm_cdf(-d1)
}

fn main() {
    let (s, k, r, sig, t) = (100.0, 100.0, 0.05, 0.2, 1.0);
    println!("call ≈ {:.4}", bs_call(s, k, r, sig, t));
    println!("put  ≈ {:.4}", bs_put(s, k, r, sig, t));
}`,
        challenge: "Sweep strikes 80..120 and print call prices (vol smile later).",
        tips: [
          "Handle t→0 as intrinsic",
          "Put-call parity: C-P = S - K e^{-rT}",
          "Vectorize offline with ndarray",
        ],
      },
      {
        id: "m09-l03",
        slug: "greeks",
        title: "Greeks: Delta, Gamma, Vega, Theta",
        duration: 28,
        summary: "Risk sensitivities from closed form and bump checks.",
        content: `## Key Greeks (call)

- **Delta** \( \\Delta = N(d_1) \)
- **Gamma** \( \\Gamma = n(d_1)/(S\\sigma\\sqrt{T}) \)
- **Vega** \( \\nu = S n(d_1)\\sqrt{T} \) (per 1.0 vol point; often /100)
- **Theta** time decay (formula varies by convention)

### Exercise

Compute delta and vega; verify delta with a finite-difference bump.`,
        starterCode: `fn norm_cdf(x: f64) -> f64 {
    let b1 = 0.319381530; let b2 = -0.356563782; let b3 = 1.781477937;
    let b4 = -1.821255978; let b5 = 1.330274429; let p = 0.2316419; let c = 0.39894228;
    let t = 1.0 / (1.0 + p * x.abs());
    let poly = ((((b5 * t + b4) * t + b3) * t + b2) * t + b1) * t;
    let pdf = c * (-x * x / 2.0).exp();
    if x >= 0.0 { 1.0 - pdf * poly } else { pdf * poly }
}

fn norm_pdf(x: f64) -> f64 {
    (1.0 / (2.0 * std::f64::consts::PI).sqrt()) * (-0.5 * x * x).exp()
}

fn bs_call(s: f64, k: f64, r: f64, sigma: f64, t: f64) -> f64 {
    let sqrt_t = t.sqrt();
    let d1 = ((s / k).ln() + (r + 0.5 * sigma * sigma) * t) / (sigma * sqrt_t);
    let d2 = d1 - sigma * sqrt_t;
    s * norm_cdf(d1) - k * (-r * t).exp() * norm_cdf(d2)
}

fn delta_call(s: f64, k: f64, r: f64, sigma: f64, t: f64) -> f64 {
    // TODO N(d1)
    0.0
}

fn main() {
    let (s, k, r, sig, t) = (100.0, 100.0, 0.05, 0.2, 1.0);
    let d = delta_call(s, k, r, sig, t);
    let bump = 0.01;
    let fd = (bs_call(s + bump, k, r, sig, t) - bs_call(s - bump, k, r, sig, t)) / (2.0 * bump);
    println!("delta analytic={:.6} fd={:.6}", d, fd);
}`,
        solution: `fn norm_cdf(x: f64) -> f64 {
    let b1 = 0.319381530;
    let b2 = -0.356563782;
    let b3 = 1.781477937;
    let b4 = -1.821255978;
    let b5 = 1.330274429;
    let p = 0.2316419;
    let c = 0.39894228;
    let t = 1.0 / (1.0 + p * x.abs());
    let poly = ((((b5 * t + b4) * t + b3) * t + b2) * t + b1) * t;
    let pdf = c * (-x * x / 2.0).exp();
    if x >= 0.0 {
        1.0 - pdf * poly
    } else {
        pdf * poly
    }
}

fn bs_call(s: f64, k: f64, r: f64, sigma: f64, t: f64) -> f64 {
    let sqrt_t = t.sqrt();
    let d1 = ((s / k).ln() + (r + 0.5 * sigma * sigma) * t) / (sigma * sqrt_t);
    let d2 = d1 - sigma * sqrt_t;
    s * norm_cdf(d1) - k * (-r * t).exp() * norm_cdf(d2)
}

fn delta_call(s: f64, k: f64, r: f64, sigma: f64, t: f64) -> f64 {
    let sqrt_t = t.sqrt();
    let d1 = ((s / k).ln() + (r + 0.5 * sigma * sigma) * t) / (sigma * sqrt_t);
    norm_cdf(d1)
}

fn main() {
    let (s, k, r, sig, t) = (100.0, 100.0, 0.05, 0.2, 1.0);
    let d = delta_call(s, k, r, sig, t);
    let bump = 0.01;
    let fd = (bs_call(s + bump, k, r, sig, t) - bs_call(s - bump, k, r, sig, t)) / (2.0 * bump);
    println!("delta analytic={:.6} fd={:.6}", d, fd);
}`,
        challenge: "Add vega = S * n(d1) * sqrt(t) and FD-check by bumping sigma.",
        tips: [
          "Central differences reduce bias",
          "Bump size tradeoff: bias vs noise",
          "Report vega per 1% in trading UIs",
        ],
      },
      {
        id: "m09-l04",
        slug: "binomial-tree",
        title: "Binomial Tree (CRR)",
        duration: 30,
        summary: "Cox-Ross-Rubinstein European call for intuition and American path.",
        content: `## CRR steps

- \( u = e^{\\sigma\\sqrt{\\Delta t}},\\; d = 1/u \)
- \( p^* = (e^{r\\Delta t} - d)/(u - d) \)
- Backward induction on discounted expectation

### Exercise

Price European call with N=100 steps; compare to BS ~10.45.`,
        starterCode: `fn binom_call(s: f64, k: f64, r: f64, sigma: f64, t: f64, n: usize) -> f64 {
    let dt = t / n as f64;
    let u = (sigma * dt.sqrt()).exp();
    let d = 1.0 / u;
    let disc = (-r * dt).exp();
    let p = ((r * dt).exp() - d) / (u - d);

    // terminal payoffs
    let mut v: Vec<f64> = (0..=n)
        .map(|j| {
            let st = s * u.powi((n - j) as i32) * d.powi(j as i32);
            (st - k).max(0.0)
        })
        .collect();

    // TODO: backward induction
    v[0]
}

fn main() {
    println!("binomial ≈ {:.4}", binom_call(100.0, 100.0, 0.05, 0.2, 1.0, 200));
}`,
        solution: `fn binom_call(s: f64, k: f64, r: f64, sigma: f64, t: f64, n: usize) -> f64 {
    let dt = t / n as f64;
    let u = (sigma * dt.sqrt()).exp();
    let d = 1.0 / u;
    let disc = (-r * dt).exp();
    let p = ((r * dt).exp() - d) / (u - d);

    let mut v: Vec<f64> = (0..=n)
        .map(|j| {
            let st = s * u.powi((n - j) as i32) * d.powi(j as i32);
            (st - k).max(0.0)
        })
        .collect();

    for i in (0..n).rev() {
        for j in 0..=i {
            v[j] = disc * (p * v[j] + (1.0 - p) * v[j + 1]);
        }
    }
    v[0]
}

fn main() {
    println!("binomial ≈ {:.4}", binom_call(100.0, 100.0, 0.05, 0.2, 1.0, 200));
}`,
        challenge: "American put: take max(exercise, continuation) at each node.",
        tips: [
          "More steps → closer to BS for Europeans",
          "Reuse buffers for speed",
          "CRR is recombining — O(n²) nodes",
        ],
      },
    ],
  },
  {
    id: "m10",
    slug: "monte-carlo",
    number: 10,
    title: "Monte Carlo Methods",
    description: "Path generation, pricing, variance reduction, and confidence intervals.",
    level: "Quant",
    color: "#4a3a8a",
    lessons: [
      {
        id: "m10-l01",
        slug: "gbm-paths",
        title: "GBM Path Simulation",
        duration: 25,
        summary: "Geometric Brownian Motion paths for equities under BS measure.",
        content: `## GBM

\[
S_{t+\\Delta t} = S_t \\exp\\big((r-\\tfrac12\\sigma^2)\\Delta t + \\sigma\\sqrt{\\Delta t}\\,Z\\big)
\]

### Exercise

Simulate one path and many terminal spots; print mean terminal vs theoretical \( S_0 e^{rT} \).`,
        starterCode: `struct Lcg { state: u64 }
impl Lcg {
    fn new(seed: u64) -> Self { Self { state: seed.max(1) } }
    fn next_f64(&mut self) -> f64 {
        self.state = self.state.wrapping_mul(1664525).wrapping_add(1013904223);
        (self.state as f64 / u64::MAX as f64).max(f64::EPSILON).min(1.0 - f64::EPSILON)
    }
}
fn box_muller(rng: &mut Lcg) -> f64 {
    let u1 = rng.next_f64();
    let u2 = rng.next_f64();
    (-2.0 * u1.ln()).sqrt() * (2.0 * std::f64::consts::PI * u2).cos()
}

fn terminal_spot(s0: f64, r: f64, sigma: f64, t: f64, rng: &mut Lcg) -> f64 {
    // single-step exact terminal
    let z = box_muller(rng);
    s0 * ((r - 0.5 * sigma * sigma) * t + sigma * t.sqrt() * z).exp()
}

fn main() {
    let mut rng = Lcg::new(7);
    let (s0, r, sig, t) = (100.0, 0.05, 0.2, 1.0);
    let n = 20_000;
    let mut sum = 0.0;
    for _ in 0..n {
        sum += terminal_spot(s0, r, sig, t, &mut rng);
    }
    let mean = sum / n as f64;
    println!("MC E[S_T]≈{:.4}  theory={:.4}", mean, s0 * (r * t).exp());
}`,
        solution: `struct Lcg { state: u64 }
impl Lcg {
    fn new(seed: u64) -> Self { Self { state: seed.max(1) } }
    fn next_f64(&mut self) -> f64 {
        self.state = self.state.wrapping_mul(1664525).wrapping_add(1013904223);
        (self.state as f64 / u64::MAX as f64).max(f64::EPSILON).min(1.0 - f64::EPSILON)
    }
}
fn box_muller(rng: &mut Lcg) -> f64 {
    let u1 = rng.next_f64();
    let u2 = rng.next_f64();
    (-2.0 * u1.ln()).sqrt() * (2.0 * std::f64::consts::PI * u2).cos()
}

fn terminal_spot(s0: f64, r: f64, sigma: f64, t: f64, rng: &mut Lcg) -> f64 {
    let z = box_muller(rng);
    s0 * ((r - 0.5 * sigma * sigma) * t + sigma * t.sqrt() * z).exp()
}

fn main() {
    let mut rng = Lcg::new(7);
    let (s0, r, sig, t) = (100.0, 0.05, 0.2, 1.0);
    let n = 20_000;
    let mut sum = 0.0;
    for _ in 0..n {
        sum += terminal_spot(s0, r, sig, t, &mut rng);
    }
    let mean = sum / n as f64;
    println!("MC E[S_T]≈{:.4}  theory={:.4}", mean, s0 * (r * t).exp());
}`,
        challenge: "Simulate multi-step paths (e.g. 50 steps) and store the path in a Vec.",
        tips: [
          "Risk-neutral drift uses r",
          "Exact terminal sampling needs one Z for Europeans",
          "Path-dependent options need full paths",
        ],
      },
      {
        id: "m10-l02",
        slug: "mc-european",
        title: "Monte Carlo European Option",
        duration: 28,
        summary: "Price call by discounted average payoff + stderr.",
        content: `## Estimator

\[
\\hat C = e^{-rT}\\frac{1}{N}\\sum \\max(S_T^{(i)}-K,0)
\]

Standard error: \( \\mathrm{std(payoffs)}/\\sqrt{N} \) then discount.

### Exercise

MC price vs BS reference; print 95% CI.`,
        starterCode: `// reuse RNG + BS from prior lessons — compact versions below
struct Lcg { state: u64 }
impl Lcg {
    fn new(seed: u64) -> Self { Self { state: seed.max(1) } }
    fn next_f64(&mut self) -> f64 {
        self.state = self.state.wrapping_mul(1664525).wrapping_add(1013904223);
        (self.state as f64 / u64::MAX as f64).max(f64::EPSILON).min(1.0 - f64::EPSILON)
    }
}
fn znorm(rng: &mut Lcg) -> f64 {
    let u1 = rng.next_f64();
    let u2 = rng.next_f64();
    (-2.0 * u1.ln()).sqrt() * (2.0 * std::f64::consts::PI * u2).cos()
}

fn mc_call(s: f64, k: f64, r: f64, sigma: f64, t: f64, n: usize, seed: u64) -> (f64, f64) {
    // returns (price, stderr)
    (0.0, 0.0)
}

fn main() {
    let (px, se) = mc_call(100.0, 100.0, 0.05, 0.2, 1.0, 50_000, 1);
    println!("MC={:.4} se={:.4} CI95=[{:.4},{:.4}]", px, se, px - 1.96 * se, px + 1.96 * se);
}`,
        solution: `struct Lcg { state: u64 }
impl Lcg {
    fn new(seed: u64) -> Self { Self { state: seed.max(1) } }
    fn next_f64(&mut self) -> f64 {
        self.state = self.state.wrapping_mul(1664525).wrapping_add(1013904223);
        (self.state as f64 / u64::MAX as f64).max(f64::EPSILON).min(1.0 - f64::EPSILON)
    }
}
fn znorm(rng: &mut Lcg) -> f64 {
    let u1 = rng.next_f64();
    let u2 = rng.next_f64();
    (-2.0 * u1.ln()).sqrt() * (2.0 * std::f64::consts::PI * u2).cos()
}

fn mc_call(s: f64, k: f64, r: f64, sigma: f64, t: f64, n: usize, seed: u64) -> (f64, f64) {
    let mut rng = Lcg::new(seed);
    let disc = (-r * t).exp();
    let mut payoffs = Vec::with_capacity(n);
    for _ in 0..n {
        let z = znorm(&mut rng);
        let st = s * ((r - 0.5 * sigma * sigma) * t + sigma * t.sqrt() * z).exp();
        payoffs.push((st - k).max(0.0));
    }
    let mean = payoffs.iter().sum::<f64>() / n as f64;
    let var = payoffs
        .iter()
        .map(|x| (x - mean).powi(2))
        .sum::<f64>()
        / (n as f64 - 1.0);
    let se = disc * (var.sqrt() / (n as f64).sqrt());
    (disc * mean, se)
}

fn main() {
    let (px, se) = mc_call(100.0, 100.0, 0.05, 0.2, 1.0, 50_000, 1);
    println!(
        "MC={:.4} se={:.4} CI95=[{:.4},{:.4}]",
        px,
        se,
        px - 1.96 * se,
        px + 1.96 * se
    );
}`,
        challenge: "Price a put with the same paths (reuse S_T).",
        tips: [
          "stderr falls as 1/sqrt(N)",
          "Antithetic variates cut variance",
          "Parallelize independent seeds offline with rayon",
        ],
      },
      {
        id: "m10-l03",
        slug: "variance-reduction",
        title: "Antithetic Variates",
        duration: 22,
        summary: "Simple variance reduction: pair Z and -Z.",
        content: `## Antithetic idea

Use both \( Z \) and \( -Z \) for each draw. Pairing reduces variance for monotonic payoffs.

### Exercise

Compare stderr with vs without antithetics at same work budget.`,
        starterCode: `struct Lcg { state: u64 }
impl Lcg {
    fn new(seed: u64) -> Self { Self { state: seed.max(1) } }
    fn next_f64(&mut self) -> f64 {
        self.state = self.state.wrapping_mul(1664525).wrapping_add(1013904223);
        (self.state as f64 / u64::MAX as f64).max(f64::EPSILON).min(1.0 - f64::EPSILON)
    }
}
fn znorm(rng: &mut Lcg) -> f64 {
    let u1 = rng.next_f64();
    let u2 = rng.next_f64();
    (-2.0 * u1.ln()).sqrt() * (2.0 * std::f64::consts::PI * u2).cos()
}

fn payoff_from_z(s: f64, k: f64, r: f64, sigma: f64, t: f64, z: f64) -> f64 {
    let st = s * ((r - 0.5 * sigma * sigma) * t + sigma * t.sqrt() * z).exp();
    (st - k).max(0.0)
}

fn main() {
    let (s, k, r, sig, t) = (100.0, 100.0, 0.05, 0.2, 1.0);
    let disc = (-r * t).exp();
    let pairs = 25_000;
    let mut rng = Lcg::new(99);
    let mut samples = Vec::with_capacity(pairs);
    for _ in 0..pairs {
        let z = znorm(&mut rng);
        let avg = 0.5 * (payoff_from_z(s, k, r, sig, t, z) + payoff_from_z(s, k, r, sig, t, -z));
        samples.push(avg);
    }
    let mean = samples.iter().sum::<f64>() / samples.len() as f64;
    let var = samples.iter().map(|x| (x - mean).powi(2)).sum::<f64>() / (samples.len() as f64 - 1.0);
    let se = disc * var.sqrt() / (samples.len() as f64).sqrt();
    println!("antithetic MC={:.4} se={:.4}", disc * mean, se);
}`,
        solution: `struct Lcg { state: u64 }
impl Lcg {
    fn new(seed: u64) -> Self { Self { state: seed.max(1) } }
    fn next_f64(&mut self) -> f64 {
        self.state = self.state.wrapping_mul(1664525).wrapping_add(1013904223);
        (self.state as f64 / u64::MAX as f64).max(f64::EPSILON).min(1.0 - f64::EPSILON)
    }
}
fn znorm(rng: &mut Lcg) -> f64 {
    let u1 = rng.next_f64();
    let u2 = rng.next_f64();
    (-2.0 * u1.ln()).sqrt() * (2.0 * std::f64::consts::PI * u2).cos()
}

fn payoff_from_z(s: f64, k: f64, r: f64, sigma: f64, t: f64, z: f64) -> f64 {
    let st = s * ((r - 0.5 * sigma * sigma) * t + sigma * t.sqrt() * z).exp();
    (st - k).max(0.0)
}

fn main() {
    let (s, k, r, sig, t) = (100.0, 100.0, 0.05, 0.2, 1.0);
    let disc = (-r * t).exp();
    let pairs = 25_000;
    let mut rng = Lcg::new(99);
    let mut samples = Vec::with_capacity(pairs);
    for _ in 0..pairs {
        let z = znorm(&mut rng);
        let avg = 0.5
            * (payoff_from_z(s, k, r, sig, t, z) + payoff_from_z(s, k, r, sig, t, -z));
        samples.push(avg);
    }
    let mean = samples.iter().sum::<f64>() / samples.len() as f64;
    let var = samples
        .iter()
        .map(|x| (x - mean).powi(2))
        .sum::<f64>()
        / (samples.len() as f64 - 1.0);
    let se = disc * var.sqrt() / (samples.len() as f64).sqrt();
    println!("antithetic MC={:.4} se={:.4}", disc * mean, se);
}`,
        challenge: "Implement control variate using known E[S_T].",
        tips: [
          "Antithetics are nearly free",
          "Control variates need known expectations",
          "Quasi-MC (Sobol) is next level offline",
        ],
      },
    ],
  },
  {
    id: "m11",
    slug: "portfolio-risk",
    number: 11,
    title: "Portfolio Construction & Risk",
    description: "Weights, PnL, VaR, and simple mean-variance ideas in Rust.",
    level: "Quant",
    color: "#2a5a7a",
    lessons: [
      {
        id: "m11-l01",
        slug: "portfolio-pnl",
        title: "Portfolio Marks & PnL",
        duration: 20,
        summary: "Positions, marks, and daily PnL aggregation.",
        content: `## Definitions

- Market value: \( \\sum q_i m_i \)
- Daily PnL: \( \\sum q_i (m_i^{t} - m_i^{t-1}) \) (ignoring fees)

### Exercise

Compute total MV and PnL from parallel slices.`,
        starterCode: `fn market_value(qty: &[f64], marks: &[f64]) -> f64 {
    qty.iter().zip(marks).map(|(q, m)| q * m).sum()
}

fn daily_pnl(qty: &[f64], prev: &[f64], curr: &[f64]) -> f64 {
    // TODO
    0.0
}

fn main() {
    let qty = [100.0, -50.0, 200.0];
    let prev = [10.0, 40.0, 5.0];
    let curr = [10.5, 39.0, 5.2];
    println!("MV   = {:.2}", market_value(&qty, &curr));
    println!("PnL  = {:.2}", daily_pnl(&qty, &prev, &curr));
}`,
        solution: `fn market_value(qty: &[f64], marks: &[f64]) -> f64 {
    qty.iter().zip(marks).map(|(q, m)| q * m).sum()
}

fn daily_pnl(qty: &[f64], prev: &[f64], curr: &[f64]) -> f64 {
    qty.iter()
        .zip(prev.iter().zip(curr.iter()))
        .map(|(q, (p, c))| q * (c - p))
        .sum()
}

fn main() {
    let qty = [100.0, -50.0, 200.0];
    let prev = [10.0, 40.0, 5.0];
    let curr = [10.5, 39.0, 5.2];
    println!("MV   = {:.2}", market_value(&qty, &curr));
    println!("PnL  = {:.2}", daily_pnl(&qty, &prev, &curr));
}`,
        challenge: "Attribute PnL per position into a Vec and print the winner.",
        tips: [
          "Shorts: negative qty, profit when price falls",
          "Align vector lengths — assert in real code",
          "Add FX conversion for multi-ccy books",
        ],
      },
      {
        id: "m11-l02",
        slug: "historical-var",
        title: "Historical VaR",
        duration: 24,
        summary: "Empirical quantile of PnL distribution.",
        content: `## Historical VaR

1. Collect historical portfolio PnL (or revalue under historical shocks)
2. Sort ascending
3. VaR at α is the α-quantile (loss as positive number often)

### Exercise

Compute 95% and 99% historical VaR from a PnL sample.`,
        starterCode: `fn historical_var(pnls: &mut [f64], alpha: f64) -> f64 {
    // alpha e.g. 0.05 for 95% VaR
    // return positive loss number: -quantile
    0.0
}

fn main() {
    let mut pnls = vec![
        1.2, -0.5, 0.3, -2.0, 0.8, -1.1, 0.4, -3.5, 1.0, -0.2,
        0.6, -1.8, 2.1, -0.9, 0.1, -2.4, 0.7, -0.3, 1.5, -4.0,
    ];
    println!("VaR95 = {:.4}", historical_var(&mut pnls.clone(), 0.05));
    println!("VaR99 = {:.4}", historical_var(&mut pnls, 0.01));
}`,
        solution: `fn historical_var(pnls: &mut [f64], alpha: f64) -> f64 {
    pnls.sort_by(|a, b| a.partial_cmp(b).unwrap());
    let n = pnls.len();
    let idx = ((alpha * n as f64).floor() as usize).min(n - 1);
    -pnls[idx] // positive loss
}

fn main() {
    let mut pnls = vec![
        1.2, -0.5, 0.3, -2.0, 0.8, -1.1, 0.4, -3.5, 1.0, -0.2, 0.6, -1.8, 2.1, -0.9,
        0.1, -2.4, 0.7, -0.3, 1.5, -4.0,
    ];
    println!("VaR95 = {:.4}", historical_var(&mut pnls.clone(), 0.05));
    println!("VaR99 = {:.4}", historical_var(&mut pnls, 0.01));
}`,
        challenge: "Also compute Expected Shortfall (average of losses beyond VaR).",
        tips: [
          "partial_cmp for f64 sorting",
          "Sign convention: risk teams often want positive VaR as loss",
          "Need many days for stable 99% VaR",
        ],
      },
      {
        id: "m11-l03",
        slug: "mean-variance",
        title: "Two-Asset Mean-Variance",
        duration: 25,
        summary: "Portfolio vol as function of weight — efficient frontier intuition.",
        content: `## Two-asset variance

\[
\\sigma_p^2 = w^2\\sigma_1^2 + (1-w)^2\\sigma_2^2 + 2w(1-w)\\rho\\sigma_1\\sigma_2
\]

### Exercise

Sweep weight w from 0..1 and find minimum-vol mix.`,
        starterCode: `fn port_vol(w: f64, s1: f64, s2: f64, rho: f64) -> f64 {
    let v = w * w * s1 * s1
        + (1.0 - w) * (1.0 - w) * s2 * s2
        + 2.0 * w * (1.0 - w) * rho * s1 * s2;
    v.sqrt()
}

fn main() {
    let (s1, s2, rho) = (0.20, 0.30, 0.2);
    let mut best_w = 0.0;
    let mut best_vol = f64::INFINITY;
    let mut w = 0.0;
    while w <= 1.0001 {
        let v = port_vol(w, s1, s2, rho);
        if v < best_vol {
            best_vol = v;
            best_w = w;
        }
        // println optional
        w += 0.05;
    }
    println!("min vol ≈ {:.4} at w≈{:.2}", best_vol, best_w);
}`,
        solution: `fn port_vol(w: f64, s1: f64, s2: f64, rho: f64) -> f64 {
    let v = w * w * s1 * s1
        + (1.0 - w) * (1.0 - w) * s2 * s2
        + 2.0 * w * (1.0 - w) * rho * s1 * s2;
    v.sqrt()
}

fn main() {
    let (s1, s2, rho) = (0.20, 0.30, 0.2);
    let mut best_w = 0.0;
    let mut best_vol = f64::INFINITY;
    let mut w = 0.0;
    while w <= 1.0001 {
        let v = port_vol(w, s1, s2, rho);
        println!("w={:.2} vol={:.4}", w, v);
        if v < best_vol {
            best_vol = v;
            best_w = w;
        }
        w += 0.05;
    }
    println!("min vol ≈ {:.4} at w≈{:.2}", best_vol, best_w);
}`,
        challenge: "Also track portfolio expected return μ_p = w μ1 + (1-w) μ2 and print return/vol.",
        tips: [
          "Closed-form min-var weight exists",
          "Constraints and transaction costs dominate live portfolios",
          "nalgebra helps for N-asset offline",
        ],
      },
    ],
  },
  {
    id: "m12",
    slug: "pro-systems",
    number: 12,
    title: "Pro Systems & Capstone",
    description: "Architecture patterns, order books, and a mini pricing engine capstone.",
    level: "Quant",
    color: "#8a2a4a",
    lessons: [
      {
        id: "m12-l01",
        slug: "order-book",
        title: "Mini Limit Order Book",
        duration: 30,
        summary: "BTreeMap-backed bids/asks and best bid/offer.",
        content: `## Design

- Bids: price → total size (sorted descending for best bid)
- Asks: price → total size (sorted ascending)

\`BTreeMap\` gives ordered keys in std.

### Exercise

Insert levels and print BBO + mid + spread.`,
        starterCode: `use std::collections::BTreeMap;

struct Book {
    bids: BTreeMap<i64, f64>, // price in cents -> size
    asks: BTreeMap<i64, f64>,
}

impl Book {
    fn new() -> Self {
        Self { bids: BTreeMap::new(), asks: BTreeMap::new() }
    }

    fn add_bid(&mut self, price_cents: i64, size: f64) {
        *self.bids.entry(price_cents).or_insert(0.0) += size;
    }

    fn add_ask(&mut self, price_cents: i64, size: f64) {
        *self.asks.entry(price_cents).or_insert(0.0) += size;
    }

    fn best_bid(&self) -> Option<(i64, f64)> {
        // TODO highest bid
        None
    }

    fn best_ask(&self) -> Option<(i64, f64)> {
        // TODO lowest ask
        None
    }
}

fn main() {
    let mut book = Book::new();
    book.add_bid(10000, 10.0);
    book.add_bid(9995, 5.0);
    book.add_ask(10005, 8.0);
    book.add_ask(10010, 12.0);

    let bb = book.best_bid().unwrap();
    let ba = book.best_ask().unwrap();
    let mid = (bb.0 + ba.0) as f64 / 200.0; // dollars
    println!("bid={:?} ask={:?} mid={:.4}", bb, ba, mid);
}`,
        solution: `use std::collections::BTreeMap;

struct Book {
    bids: BTreeMap<i64, f64>,
    asks: BTreeMap<i64, f64>,
}

impl Book {
    fn new() -> Self {
        Self {
            bids: BTreeMap::new(),
            asks: BTreeMap::new(),
        }
    }

    fn add_bid(&mut self, price_cents: i64, size: f64) {
        *self.bids.entry(price_cents).or_insert(0.0) += size;
    }

    fn add_ask(&mut self, price_cents: i64, size: f64) {
        *self.asks.entry(price_cents).or_insert(0.0) += size;
    }

    fn best_bid(&self) -> Option<(i64, f64)> {
        self.bids.iter().next_back().map(|(p, s)| (*p, *s))
    }

    fn best_ask(&self) -> Option<(i64, f64)> {
        self.asks.iter().next().map(|(p, s)| (*p, *s))
    }
}

fn main() {
    let mut book = Book::new();
    book.add_bid(10000, 10.0);
    book.add_bid(9995, 5.0);
    book.add_ask(10005, 8.0);
    book.add_ask(10010, 12.0);

    let bb = book.best_bid().unwrap();
    let ba = book.best_ask().unwrap();
    let mid = (bb.0 + ba.0) as f64 / 200.0;
    println!("bid={:?} ask={:?} mid={:.4}", bb, ba, mid);
}`,
        challenge: "Reject crossing adds (bid >= best ask) with a Result.",
        tips: [
          "Integer ticks avoid float key pain",
          "Production books need order IDs & priority queues",
          "next_back on BTreeMap is best bid",
        ],
      },
      {
        id: "m12-l02",
        slug: "pricing-engine",
        title: "Capstone: Mini Pricing Engine",
        duration: 35,
        summary: "Unify BS + MC behind a trait and price a small book of options.",
        content: `## Capstone goals

1. Trait \`Pricer\` with \`price(&self, opt: &OptionSpec) -> f64\`
2. \`BsPricer\` and \`McPricer\` implementations
3. Aggregate portfolio PV

This mirrors how real systems abstract models behind interfaces.

### Exercise

Complete the engine and print book PV.`,
        starterCode: `#[derive(Clone, Copy)]
enum OptType { Call, Put }

struct OptionSpec {
    opt_type: OptType,
    s: f64,
    k: f64,
    r: f64,
    sigma: f64,
    t: f64,
    qty: f64,
}

fn norm_cdf(x: f64) -> f64 {
    let b1 = 0.319381530; let b2 = -0.356563782; let b3 = 1.781477937;
    let b4 = -1.821255978; let b5 = 1.330274429; let p = 0.2316419; let c = 0.39894228;
    let t = 1.0 / (1.0 + p * x.abs());
    let poly = ((((b5 * t + b4) * t + b3) * t + b2) * t + b1) * t;
    let pdf = c * (-x * x / 2.0).exp();
    if x >= 0.0 { 1.0 - pdf * poly } else { pdf * poly }
}

fn bs_price(o: &OptionSpec) -> f64 {
    let sqrt_t = o.t.sqrt();
    let d1 = ((o.s / o.k).ln() + (o.r + 0.5 * o.sigma * o.sigma) * o.t) / (o.sigma * sqrt_t);
    let d2 = d1 - o.sigma * sqrt_t;
    let disc_k = o.k * (-o.r * o.t).exp();
    match o.opt_type {
        OptType::Call => o.s * norm_cdf(d1) - disc_k * norm_cdf(d2),
        OptType::Put => disc_k * norm_cdf(-d2) - o.s * norm_cdf(-d1),
    }
}

fn main() {
    let book = vec![
        OptionSpec { opt_type: OptType::Call, s: 100.0, k: 100.0, r: 0.05, sigma: 0.2, t: 1.0, qty: 10.0 },
        OptionSpec { opt_type: OptType::Put, s: 100.0, k: 95.0, r: 0.05, sigma: 0.25, t: 0.5, qty: -5.0 },
        OptionSpec { opt_type: OptType::Call, s: 100.0, k: 110.0, r: 0.05, sigma: 0.2, t: 1.0, qty: 20.0 },
    ];

    let mut pv = 0.0;
    for (i, o) in book.iter().enumerate() {
        let unit = bs_price(o);
        let line = unit * o.qty;
        println!("leg {} unit={:.4} line={:.2}", i + 1, unit, line);
        pv += line;
    }
    println!("book PV = {:.2}", pv);
}`,
        solution: `#[derive(Clone, Copy)]
enum OptType {
    Call,
    Put,
}

struct OptionSpec {
    opt_type: OptType,
    s: f64,
    k: f64,
    r: f64,
    sigma: f64,
    t: f64,
    qty: f64,
}

fn norm_cdf(x: f64) -> f64 {
    let b1 = 0.319381530;
    let b2 = -0.356563782;
    let b3 = 1.781477937;
    let b4 = -1.821255978;
    let b5 = 1.330274429;
    let p = 0.2316419;
    let c = 0.39894228;
    let t = 1.0 / (1.0 + p * x.abs());
    let poly = ((((b5 * t + b4) * t + b3) * t + b2) * t + b1) * t;
    let pdf = c * (-x * x / 2.0).exp();
    if x >= 0.0 {
        1.0 - pdf * poly
    } else {
        pdf * poly
    }
}

fn bs_price(o: &OptionSpec) -> f64 {
    let sqrt_t = o.t.sqrt();
    let d1 = ((o.s / o.k).ln() + (o.r + 0.5 * o.sigma * o.sigma) * o.t) / (o.sigma * sqrt_t);
    let d2 = d1 - o.sigma * sqrt_t;
    let disc_k = o.k * (-o.r * o.t).exp();
    match o.opt_type {
        OptType::Call => o.s * norm_cdf(d1) - disc_k * norm_cdf(d2),
        OptType::Put => disc_k * norm_cdf(-d2) - o.s * norm_cdf(-d1),
    }
}

fn main() {
    let book = vec![
        OptionSpec {
            opt_type: OptType::Call,
            s: 100.0,
            k: 100.0,
            r: 0.05,
            sigma: 0.2,
            t: 1.0,
            qty: 10.0,
        },
        OptionSpec {
            opt_type: OptType::Put,
            s: 100.0,
            k: 95.0,
            r: 0.05,
            sigma: 0.25,
            t: 0.5,
            qty: -5.0,
        },
        OptionSpec {
            opt_type: OptType::Call,
            s: 100.0,
            k: 110.0,
            r: 0.05,
            sigma: 0.2,
            t: 1.0,
            qty: 20.0,
        },
    ];

    let mut pv = 0.0;
    for (i, o) in book.iter().enumerate() {
        let unit = bs_price(o);
        let line = unit * o.qty;
        println!("leg {} unit={:.4} line={:.2}", i + 1, unit, line);
        pv += line;
    }
    println!("book PV = {:.2}", pv);
}`,
        challenge: "Add net delta for the book using analytic call/put deltas.",
        tips: [
          "Traits let you swap BS vs MC models",
          "qty sign encodes long/short",
          "Next: wire market data feeds with tokio locally",
        ],
      },
      {
        id: "m12-l03",
        slug: "next-steps",
        title: "Pro Next Steps",
        duration: 15,
        summary: "Where to go after this course: crates, systems, and careers.",
        content: `## You've built

- Rust ownership mastery applied to financial domain types
- std collections for books and portfolios
- Closed-form BS, binomial, Monte Carlo
- Risk metrics: vol, corr, VaR
- A mini pricing engine pattern

## Level up locally

\`\`\`toml
serde, serde_json, csv
rand, rand_distr
rayon
ndarray, nalgebra
polars
chrono, time
tokio, reqwest
plotters
criterion
\`\`\`

## Project ideas

1. **Backtester** — CSV bars → signals → PnL → Sharpe
2. **Options dashboard** — BS surface + Greeks table
3. **Market data recorder** — websocket → parquet
4. **Heston MC** — stochastic vol paths
5. **Risk service** — HTTP API returning VaR

## Career angle

Rust is growing in trading firms, crypto venues, and risk engines. Pair language skill with market microstructure, derivatives math, and systems design.

### Final exercise

Write a short program that prints your personal learning checklist and one project you'll build next.`,
        starterCode: `fn main() {
    let checklist = [
        "Ownership & borrowing — solid",
        "Iterators & collections — solid",
        "Black-Scholes + Greeks — coded",
        "Monte Carlo Europeans — coded",
        "Historical VaR — coded",
        "Next project: ___________",
    ];
    println!("Rust → Quant checklist\\n{}", "=".repeat(28));
    for (i, item) in checklist.iter().enumerate() {
        println!("{}. {}", i + 1, item);
    }
}`,
        solution: `fn main() {
    let checklist = [
        "Ownership & borrowing — solid",
        "Iterators & collections — solid",
        "Black-Scholes + Greeks — coded",
        "Monte Carlo Europeans — coded",
        "Historical VaR — coded",
        "Next project: equity options backtester in Rust",
    ];
    println!("Rust → Quant checklist\n{}", "=".repeat(28));
    for (i, item) in checklist.iter().enumerate() {
        println!("{}. {}", i + 1, item);
    }
}`,
        challenge: "Fork this site's patterns: build a local Cargo workspace with bs, mc, risk crates.",
        tips: [
          "Ship small projects end-to-end",
          "Read production code: Polars, rust-analyzer, exchange open source",
          "Stay curious — markets + systems is the edge",
        ],
      },
    ],
  },
];

export function getAllLessons(): (Lesson & { module: Module })[] {
  return curriculum.flatMap((module) =>
    module.lessons.map((lesson) => ({ ...lesson, module }))
  );
}

export function getModule(slug: string): Module | undefined {
  return curriculum.find((m) => m.slug === slug);
}

export function getLesson(
  moduleSlug: string,
  lessonSlug: string
): { module: Module; lesson: Lesson; index: number } | undefined {
  const module = getModule(moduleSlug);
  if (!module) return undefined;
  const index = module.lessons.findIndex((l) => l.slug === lessonSlug);
  if (index < 0) return undefined;
  return { module, lesson: module.lessons[index], index };
}

export function getAdjacentLessons(
  moduleSlug: string,
  lessonSlug: string
): { prev?: { moduleSlug: string; lessonSlug: string; title: string }; next?: { moduleSlug: string; lessonSlug: string; title: string } } {
  const all = getAllLessons();
  const idx = all.findIndex((l) => l.module.slug === moduleSlug && l.slug === lessonSlug);
  if (idx < 0) return {};
  const prevLesson = idx > 0 ? all[idx - 1] : undefined;
  const nextLesson = idx < all.length - 1 ? all[idx + 1] : undefined;
  return {
    prev: prevLesson
      ? { moduleSlug: prevLesson.module.slug, lessonSlug: prevLesson.slug, title: prevLesson.title }
      : undefined,
    next: nextLesson
      ? { moduleSlug: nextLesson.module.slug, lessonSlug: nextLesson.slug, title: nextLesson.title }
      : undefined,
  };
}

export function courseStats() {
  const lessons = getAllLessons();
  const minutes = lessons.reduce((a, l) => a + l.duration, 0);
  return {
    modules: curriculum.length,
    lessons: lessons.length,
    minutes,
    hours: Math.round((minutes / 60) * 10) / 10,
  };
}
