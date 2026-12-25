<h1 align="center">NestJS CRUD Demo</h1>

<p align="center">
  🚀 A simple CRUD application that shows how NestJS works
</p>

<hr/>

<h2>📘 Description</h2>

<p>
  This project is a <strong>demonstration of a CRUD application</strong> built using
  <strong>NestJS</strong>.  
  It was created to explain the <strong>core architecture</strong> of a Nest application,
  including modules, controllers and services.
</p>

<hr/>

<h2>⚙️ NestJS Setup</h2>

<h3>Install the NestJS CLI (Global)</h3>

<pre>
<code>
npm i -g @nestjs/cli
</code>
</pre>

<h3>Create a New NestJS Project</h3>

<pre>
<code>
nest new project-name
</code>
</pre>

<hr/>

<h2>📦 Project Setup</h2>

<p>Install the project dependencies:</p>

<pre>
<code>
pnpm install
</code>
</pre>

<hr/>

<h2>▶️ Run the Application</h2>

<pre>
<code>
# development
pnpm run start

# watch mode (recommended)
pnpm run start:dev

# production
pnpm run build
pnpm run start:prod
</code>
</pre>

<hr/>

<h2>🧠 Core Concepts in NestJS</h2>

<ul>
  <li>
    <strong>Module</strong><br/>
    Groups related controllers and services
  </li>
  <br/>
  <li>
    <strong>Controller</strong><br/>
    Handles incoming HTTP requests (similar to Express routes)
  </li>
  <br/>
  <li>
    <strong>Service (Provider)</strong><br/>
    Contains the business logic
  </li>
</ul>

<hr/>

<h2>🛠 Generate a CRUD Resource</h2>

<p>
  To generate a complete CRUD structure (module, controller, service):
</p>

<pre>
<code>
nest g resource users --no-spec
</code>
</pre>

<p>This command automatically creates:</p>

<ul>
  <li>Users Module</li>
  <li>Users Controller</li>
  <li>Users Service</li>
  <li>Basic CRUD endpoints</li>
</ul>

<h3>Endpoints in This Project</h3>

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/users` | Create a user |
| GET | `/users` | Get all users |
| GET | `/users/:id` | Get one user |
| PATCH | `/users/:id` | Update a user |
| DELETE | `/users/:id` | Delete a user |

<hr/>

<h2>🧪 Run Tests</h2>

<pre>
<code>
# unit tests
pnpm run test

# e2e tests
pnpm run test:e2e

# test coverage
pnpm run test:cov
</code>
</pre>

<hr/>

<p align="center">
  ⭐ Built to explain NestJS fundamentals with a simple CRUD example
</p>
