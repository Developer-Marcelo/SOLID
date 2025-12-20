# SOLID Principles – TypeScript Examples

This repository contains practical examples of the **SOLID** principles, implemented in **TypeScript**, with a focus on clarity, best practices, and clean architecture.

The examples are created to **demonstrate concepts**, not frameworks.

## 🟢 Single Responsibility Principle (SRP)

> A class should have only one reason to change.

**Example:**  
Separation between `UserService` (business rules) and `UserRepository` (data access).

- The service validates business rules
- The repository only handles persistence
- Reduces coupling and makes testing easier

📁 `src/single-responsibility/`

---

## 🔵 Open/Closed Principle (OCP)

> Entities should be open for extension but closed for modification.

**Example:**  
Payment processing using a `PaymentMethod` interface.

- New payment methods can be added
- No modification is needed in the processor

📁 `src/open-closed/`

---

## 🟣 Liskov Substitution Principle (LSP)

> Objects of a base class should be replaceable by objects of its subclasses without breaking the system.

**Example:**  
`Bird` interface with the method `move()`.

- `FlyingBird` and `Penguin` respect the contract
- No implementation breaks the client code

📁 `src/liskov-substitution/`

---

## 🟠 Interface Segregation Principle (ISP)

> No class should be forced to depend on methods it does not use.

**Example:**  
Interfaces `Workable` and `Eatable`.

- Humans work and eat
- Robots only work
- Small, focused interfaces

📁 `src/interface-segregation/`

---

## 🔴 Dependency Inversion Principle (DIP)

> High-level modules should not depend on low-level modules; both should depend on abstractions.

**Example:**  
`NotificationService` depends on the `MessageSender` interface.

- Implementations like Email, SMS, and WhatsApp are interchangeable
- The service does not know infrastructure details

📁 `src/dependency-inversion/`

---

## 🚀 Technologies

- TypeScript
- Object-Oriented Programming
- SOLID Principles

---

## 📌 Purpose

To demonstrate mastery of SOLID concepts and their applicability for cleaner, more cohesive code.
