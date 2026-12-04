<img width="1366" height="768" alt="Captura de tela 2026-12-04 152755" src="https://github.com/user-attachments/assets/242bca59-6865-4664-9aab-1a51416fc173" />
<img width="576" height="388" alt="Captura de tela 2026-12-04 152719" src="https://github.com/user-attachments/assets/dd4cdbab-adc8-4c94-8de3-162837750eba" />
<img width="711" height="376" alt="Captura de tela 2026-12-03 165253" src="https://github.com/user-attachments/assets/800866e7-146f-4e61-b0e5-47393c00c9b1" />
<img width="1366" height="768" alt="Captura de tela 2026-12-03 165241" src="https://github.com/user-attachments/assets/77eae7b4-4712-4587-aee0-3ba268aa10c3" />
<img width="1366" height="768" alt="Captura de tela 2026-12-03 165232" src="https://github.com/user-attachments/assets/778be285-f4e9-439e-bece-8500ac73ae34" />
<img width="1366" height="768" alt="Captura de tela 2026-12-03 165224" src="https://github.com/user-attachments/assets/cbee2c3e-815a-4cc8-b775-a8b235bd9fea" />
<img width="1366" height="768" alt="Captura de tela 2026-12-03 165215" src="https://github.com/user-attachments/assets/012c54b8-5fac-4ca1-ac9a-bb3ece04593a" />
<img width="1366" height="768" alt="Captura de tela 2026-12-03 165209" src="https://github.com/user-attachments/assets/689236bd-56eb-4412-8aca-601862d5bfa2" />
<img width="705" height="355" alt="Captura de tela 2026-12-03 165155" src="https://github.com/user-attachments/assets/40e832b0-e800-43d5-b063-df5f85643644" />
<img width="1366" height="768" alt="Captura de tela 2026-12-03 165124" src="https://github.com/user-attachments/assets/a55afecf-ca2d-478d-9335-82f320ad77bc" />
<img width="1366" height="768" alt="Captura de tela 2026-12-03 165116" src="https://github.com/user-attachments/assets/65db6d09-5ce5-457f-a2a2-d7a6b1f2eaf0" />
<img width="1366" height="768" alt="Captura de tela 2026-12-03 165108" src="https://github.com/user-attachments/assets/4498fa4e-31a5-418c-a8cc-342cc8d8231f" />
<img width="1366" height="768" alt="Captura de tela 2026-12-03 165056" src="https://github.com/user-attachments/assets/37682908-fc44-4706-8caa-6744442c87c0" />
<img width="1366" height="768" alt="Captura de tela 2026-12-03 165026" src="https://github.com/user-attachments/assets/e35fdda1-8e7c-4062-a32f-704cf64f40dd" />
<img width="1366" height="768" alt="Captura de tela 2026-12-03 164953" src="https://github.com/user-attachments/assets/e55b617f-7dff-4247-ad0f-99dad4916a7e" />
<img width="1366" height="768" alt="Captura de tela 2026-12-03 164946" src="https://github.com/user-attachments/assets/9367f1fb-4d14-49c3-9d7d-47c3bc9dd1a0" />
<img width="1366" height="768" alt="Captura de tela 2026-12-03 164937" src="https://github.com/user-attachments/assets/996e31ea-ac73-4be6-82ee-704fd0deb52a" />
<img width="1366" height="768" alt="Captura de tela 2026-12-03 164906" src="https://github.com/user-attachments/assets/b17cbd97-f44b-4a10-8c27-ddc74e87f356" />
# BankSecure Platform

**Cloud Security · Backend Engineering · DevSecOps · Platform Engineering · SRE**

Plataforma demonstrativa de engenharia de software inspirada nos desafios tecnológicos do setor financeiro, desenvolvida para explorar arquitetura backend, segurança de aplicações, infraestrutura cloud e confiabilidade operacional.

O projeto tem como objetivo construir um ecossistema modular de serviços financeiros demonstrativos, controles de segurança automatizados e infraestrutura observável.

> Projeto independente, desenvolvido para fins educacionais e de portfólio. Sem vínculo com Itaú, Santander, Bradesco ou qualquer outra instituição financeira.

## Arquitetura

A plataforma será inicialmente desenvolvida como um **monólito modular**, com domínios independentes e responsabilidades bem definidas.

### Domínios principais

| Domínio | Responsabilidade |
|---|---|
| Banking Core | Pagamentos, cobranças, transações e regras de negócio |
| Security Control Plane | Identidade, autorização, auditoria e políticas de segurança |
| DevSecOps Center | Automação de testes e controles de segurança |
| Cloud Infrastructure | Provisionamento, containers e infraestrutura |
| Observability & Reliability | Métricas, logs, traces e confiabilidade |

## Stack tecnológica

| Categoria | Tecnologias |
|---|---|
| Backend | Java, Spring Boot, Node.js, TypeScript |
| Frontend | React, TypeScript |
| Banco de dados | MySQL |
| APIs | REST, OpenAPI |
| Mensageria | Apache Kafka |
| Cloud | AWS |
| Infraestrutura | Terraform, Docker, Kubernetes |
| CI/CD | GitHub Actions |
| Segurança | Semgrep, Trivy, OWASP ZAP, Checkov, GitLeaks |
| Policy as Code | Open Policy Agent |
| Observabilidade | Prometheus, Grafana, OpenTelemetry, Jaeger |

*As tecnologias serão incorporadas progressivamente, conforme a evolução técnica do projeto.*

## Roadmap

- [ ] Fundamentos de Linux, redes e infraestrutura.
- [ ] Arquitetura e implementação do Banking Core.
- [ ] Autenticação, autorização e segurança de APIs.
- [ ] Cloud AWS e infraestrutura como código.
- [ ] Docker e Kubernetes.
- [ ] Pipeline CI/CD com controles DevSecOps.
- [ ] Threat Modeling e Policy as Code.
- [ ] Observabilidade e práticas de SRE.
- [ ] Testes, documentação e consolidação.

## Documentação

A documentação técnica será mantida em `docs/`, organizada por domínio:

- Architecture
- Security
- DevSecOps
- Cloud
- SRE
- Roadmap

## Objetivos de engenharia

- Aplicar princípios SOLID e Clean Code.
- Desenvolver APIs seguras e testáveis.
- Implementar segurança desde a concepção.
- Automatizar controles no ciclo de desenvolvimento.
- Aplicar o princípio do menor privilégio.
- Documentar decisões arquiteturais.
- Desenvolver práticas de monitoramento e resposta a incidentes.

## Objetivo profissional

Desenvolver competências práticas e demonstráveis em:

- Backend Engineering
- Cloud Security Engineering
- Application Security
- DevSecOps Engineering
- Platform Engineering
- Site Reliability Engineering (SRE)

---

**Status:** Planejamento e estruturação inicial.

**Autor:** Johnatan Quenes
