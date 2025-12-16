# SOLID Principles – TypeScript Examples

Este repositório contém exemplos práticos dos princípios **SOLID**, implementados em **TypeScript**, com foco em clareza, boas práticas e arquitetura limpa.

Os exemplos foram criados com o objetivo de demonstrar **conceitos**, não frameworks.

## 🟢 Single Responsibility Principle (SRP)

> Uma classe deve ter apenas um motivo para mudar.

**Exemplo:**  
Separação entre `UserService` (regras de negócio) e `UserRepository` (acesso a dados).

- O serviço valida regras
- O repositório apenas gerencia persistência
- Reduz acoplamento e facilita testes

📁 `src/single-responsability/`

---

## 🔵 Open/Closed Principle (OCP)

> Entidades devem estar abertas para extensão, mas fechadas para modificação.

**Exemplo:**  
Processamento de pagamento usando uma interface `PaymentMethod`.

- Novos métodos de pagamento podem ser adicionados
- Nenhuma modificação é necessária no processador

📁 `src/open-closed/`

---

## 🟣 Liskov Substitution Principle (LSP)

> Objetos de uma classe base devem poder ser substituídos por suas subclasses sem quebrar o sistema.

**Exemplo:**  
Interface `Bird` com o método `move()`.

- `FlyingBird` e `Penguin` respeitam o contrato
- Nenhuma implementação quebra o código cliente

📁 `src/liskov-substitution/`

## 🟠 Interface Segregation Principle (ISP)

> Nenhuma classe deve ser forçada a depender de métodos que não utiliza.

**Exemplo:**  
Interfaces `Workable` e `Eatable`.

- Humanos trabalham e comem
- Robôs apenas trabalham
- Interfaces pequenas e focadas

📁 `src/interface-segregation/`

---

## 🔴 Dependency Inversion Principle (DIP)

> Módulos de alto nível não devem depender de módulos de baixo nível, ambos devem depender de abstrações.

**Exemplo:**  
`NotificationService` depende da interface `MessageSender`.

- Implementações como Email, SMS e WhatsApp são intercambiáveis
- O serviço não conhece detalhes de infraestrutura

📁 `src/dependency-inversion/`

---

## 🚀 Tecnologias

- TypeScript
- Programação Orientada a Objetos
- Princípios SOLID

---

## 📌 Objetivo

Demonstrar domínio sobre os conceitos SOLID, aplicabilidade para um código mais limpo e coeso.
