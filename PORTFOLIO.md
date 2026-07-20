# Grayfhiel Imman M. Campos — Software Portfolio

A curated selection of projects spanning full-stack web development, networked game programming, and object-oriented systems design.

---

## PART 1 — MAJOR PROJECTS

---

### CommonGrounds — Community Hub & Multi-Vendor Marketplace Platform

**Role & Context:** Backend & Full-Stack Developer — 5-person collaborative web application built on Django.

**Tech Stack:** Python, Django 5.2, SQLite, Pillow, WhiteNoise, Gunicorn, HTML/CSS templates; deployed with a Procfile + python-dotenv configuration.

**The Elevator Pitch:** A unified community platform that brings five distinct neighborhood activities — a marketplace, a book-lending club, a commissions job board, a DIY project hub, and a local events calendar — under one role-based account system.

**Core Features:**
- **Multi-vendor merch store** with product listings, stock tracking, status states (Available / On sale / Out of stock), and a session-aware shopping cart and checkout flow.
- **Book club library** supporting contributions, genre browsing, reviews, bookmarks, and a full borrow/return lending workflow.
- **Commissions job board** where makers post commissions broken into individual jobs, and members apply for roles with pending/accepted/rejected application tracking.
- **DIY projects + local events** modules with categories, favorites/Kanban-style status (Backlog/To-Do/Done), ratings, image uploads, and event sign-ups with capacity limits.

**Technical Achievements:**
- **Role-Based Access Control** built from scratch via a reusable `RoleRequiredMixin` (for class-based views) and a parallel `role_required` decorator (for function views), enforcing permissions like *Market Seller* and *Commission Maker* against a many-to-many Profile↔Role schema.
- **Design-pattern-driven architecture:** implemented the **Strategy pattern** to cleanly separate authenticated vs. guest purchase flows, and a **Service layer** (`CommissionService`) wrapping multi-step writes in atomic database transactions to guarantee data integrity.
- **Advanced ORM engineering:** custom queryset ordering with `Case`/`When` annotations, `Q`-object filtering to partition "my / applied / all" listings, and a `UniqueConstraint` to prevent duplicate event sign-ups at the database level.
- **Normalized relational schema** across six Django apps with thoughtful `on_delete` strategies (CASCADE vs. SET_NULL) and clean foreign-key/reverse-relation naming.

---

### Bayani Brawl — Real-Time Networked Fighting Game

**Role & Context:** Co-Developer (2-person team) — Final project demonstrating client-server networking and concurrency in Java.

**Tech Stack:** Java, Java Swing (custom rendering), Java Sockets (TCP), multithreading, sprite/tile-based 2D engine.

**The Elevator Pitch:** A two-player, Smash-style platform fighter steeped in Filipino mythology — pitting the Aswang against the Tikbalang — that synchronizes live combat across two machines over a TCP socket connection.

**Core Features:**
- **Online 1-v-1 multiplayer** where two clients connect to a central game server that authoritatively syncs both players' positions, states, and animations in real time.
- **Stock-based fighting mechanics** with health, knockback, multiple character states (idle/move/attack), and directional sprite facing.
- **Tile-based stages** with a `StageManager` and map loading, plus animated character rosters (Aswang, Tikbalang) rendered from sprite sheets.
- **Custom game loop** with a dedicated `KeyHandler`, `GameCanvas`, and `GameFrame` driving input, update, and render cycles.

**Technical Achievements:**
- **Authoritative client-server architecture:** a `GameServer` accepts two socket connections and brokers all game state, preventing desync between clients.
- **Concurrency model** using paired `ReadFromClient` / `WriteToClient` `Runnable` threads per player, so network I/O never blocks the render loop.
- **Custom collision engine** (`CollisionChecker`) performing tile-aware AABB resolution for grounding, walls, and jump-stopping — physics built without a game framework.

---

### Card Clash — Turn-Based Console & GUI Card Battler

**Role & Context:** Sole Developer — object-oriented programming course project.

**Tech Stack:** Java, Java Swing (JFrame GUI), OOP, command-line argument parsing.

**The Elevator Pitch:** A two-player strategic card-battling game where players draw, attack, and swap typed cards to eliminate their opponent's hand — playable through both a text console and a graphical interface.

**Core Features:**
- **Dual front-ends:** a `GameConsole` text interface and a `SimpleGUI` Swing window, both driving the same underlying game engine.
- **Strategic combat** with attack and swap actions, typed cards (name, type, health, attack value), and five-card hands per player.
- **Configurable startup** via command-line arguments, including an optional `random` mode that randomizes the deal without altering draw logic.
- **Win-condition detection** that tracks card elimination and declares a winner automatically.

**Technical Achievements:**
- **Clean OOP decomposition** with single-responsibility classes — `Card` (identity/damage), `Player` (hand management), and `GameMaster` (rules orchestration, dealing, turn management).
- **Engine/UI separation** allowing two completely different interfaces to reuse one rules engine — an early demonstration of separation-of-concerns.
- **Encapsulated state** with private fields and controlled mutation methods for drawing, attacking, and swapping.

---

### Stringscape — Interactive Java Graphics & Audio Scene

**Role & Context:** Co-Developer (2-person team) — midterm project in interactive graphics programming.

**Tech Stack:** Java, Java 2D Graphics / Swing, custom fonts, audio playback.

**The Elevator Pitch:** A composed, interactive 2D scene rendering a guitar and amplifier setup — where on-screen guitar strings and notes respond with sound, turning static graphics into a playable visual instrument.

**Core Features:**
- **Hand-built vector scene** assembled from primitive shapes (circles, rectangles, lines) into recognizable objects — a guitar neck, strings, speakers, and notes.
- **Audio-visual interactivity** mapping individual strings (Low E through High E) to bundled sound assets.
- **Custom typography and assets** with embedded fonts and a managed sounds directory.
- **Layered canvas rendering** via `SceneCanvas` and `SceneFrame` orchestrated from a `SceneStarter` entry point.

**Technical Achievements:**
- **Reusable shape abstraction** through a `DrawingObject` base and concrete shapes (`Circle`, `Rectangle`, `Square`, `Line`), composed into higher-level objects (`GuitarNeck`, `Speakers`, `Note`).
- **Scene-graph-style composition** assembling dozens of drawable components into a single coherent, layered frame.

---

### RecipeBook — Django Template & Routing Web App

**Role & Context:** Developer — introductory Django web project.

**Tech Stack:** Python, Django, SQLite, Django Template Language.

**The Elevator Pitch:** A server-rendered recipe browser that serves a recipe list and individual recipe pages, demonstrating the core Django request/response cycle.

**Core Features:**
- **Recipe list view** rendering multiple recipes with their full ingredient breakdowns (name + quantity).
- **Per-recipe detail pages** routed at dedicated URLs.
- **Context-driven templates** that pass structured Python data into the Django Template Language for rendering.

**Technical Achievements:**
- **Clean URL-to-view routing** wiring named URL patterns through a dedicated app-level `urls.py`.
- **View/template separation** following Django's MVT (Model-View-Template) conventions, passing nested context dictionaries into reusable templates — a foundation for data-driven web pages.

---

## PART 2 — COURSEWORK & FOUNDATIONAL LABS

**Section Title:** Coursework & Foundational Labs

**Topics Covered:** Python scripting, Java fundamentals, object-oriented programming, interfaces & polymorphism, algorithmic problem solving, array manipulation, string processing, 2D geometry & collision detection, GUI programming with Swing, file/console I/O, and game logic implementation (including a complete terminal **Wordle** clone with custom letter-feedback scoring).

**Summary:** A progressive series of hands-on activities (HOA1–HOA3) and standalone exercises built foundational rigor in both Python and Java, advancing from basic scripting and algorithm design toward interface-driven, object-oriented architectures. Early labs implemented reusable contracts — such as an `Operation` interface backing pluggable algorithms (greatest-sum, largest-integers, uniqueness checks) — alongside geometry and collision exercises (`MyRectangle`, `CollisionTester`) and OOP modeling tasks like a state-managed `CoffeeMachine`. Across every submission, consistent documentation, academic-integrity attestation, and clean, single-responsibility design reinforced disciplined software-engineering habits well before they were applied to the larger capstone projects above.
