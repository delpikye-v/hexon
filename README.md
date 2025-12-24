<div>
  <h1>hexon</h1>
  <p>Framework-agnostic DDD-lite core for hexagonal architecture</p>
</div>

---

[![NPM](https://img.shields.io/npm/v/hexon.svg)](https://www.npmjs.com/package/hexon)
[![JavaScript Style Guide](https://img.shields.io/badge/code_style-standard-brightgreen.svg)](https://standardjs.com)
![Downloads](https://img.shields.io/npm/dt/hexon.svg)

---

#### ✨ Overview

- **hexon** is a lightweight, framework-agnostic toolkit for building
applications using **Domain-Driven Design (DDD-lite)** and
**Hexagonal / Clean Architecture** principles.

- It focuses on **clear domain boundaries**, not frameworks.

---

#### 🎯 Features

- ✅ Entities & Value Objects
- ✅ Use Cases (Application layer)
- ✅ Typed Dependency Injection
- ✅ Domain-safe error handling
- ✅ Framework-agnostic (Node, Browser, Worker)
- ❌ No React
- ❌ No UI
- ❌ No magic

---

#### 📦 Installation

```bash
npm install hexon
# or
yarn add hexon
# or
pnpm add hexon
```

---

#### 🚀 Usage Example

##### 1️⃣ Domain Entity
```js
import { Entity, DomainError } from "hexon"

export class UserAccount extends Entity<string> {
  constructor(
    id: string,
    private active: boolean
  ) {
    super(id)
  }

  activate() {
    if (this.active) {
      throw new DomainError("Account is already active")
    }
    this.active = true
  }

  isActive() {
    return this.active
  }
}
```

##### 2️⃣ Repository Interface (Domain Port)

```js
export interface UserAccountRepository {
  get(id: string): Promise<UserAccount>
  save(account: UserAccount): Promise<void>
}
```

##### 3️⃣ Use Case (Application Layer)

```js
import { UseCase, Result, ok } from "hexon"

type Input = { userId: string }

export class ActivateAccount
  implements UseCase<Input, UserAccount>
{
  constructor(
    private readonly repo: UserAccountRepository
  ) {}

  async execute(
    input: Input
  ): Promise<Result<UserAccount>> {
    const account = await this.repo.get(input.userId)

    account.activate()
    await this.repo.save(account)

    return ok(account)
  }
}
```

##### 4️⃣ Dependency Injection

```js
import { createToken, container } from "hexon"

const USER_ACCOUNT_REPOSITORY =
  createToken<UserAccountRepository>(
    "UserAccountRepository"
  )

container.register(
  USER_ACCOUNT_REPOSITORY,
  () => new ApiUserAccountRepository()
)
```

##### 5️⃣ Runtime Execution
```js
const repo = container.resolve(USER_ACCOUNT_REPOSITORY)
const useCase = new ActivateAccount(repo)

const result = await useCase.execute({
  userId: "user-1"
})

if (result.ok) {
  console.log(
    "Account active:",
    result.data.isActive()
  )
}
```

---

#### 🧠 Architecture Philosophy

```bash
Domain
 ├─ Entities
 ├─ Value Objects
 └─ Business Rules

Application
 ├─ Use Cases
 └─ Ports (Interfaces)

Infrastructure
 ├─ API / DB / Cache
 └─ Adapters (outside hexon)
```

- hexon lives in the center.
- Frameworks stay at the edges.

--- 

#### 📄 License

MIT