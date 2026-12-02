# ADR-001 — Backend Technology

## Status

Accepted

## Contexto

O BankSecure Platform precisa estabelecer uma tecnologia principal para implementação dos serviços backend, considerando requisitos de segurança, integridade transacional, manutenibilidade e evolução arquitetural.

## Decisão aprovada

Adotar Java com Spring Boot como tecnologia principal do Banking Core.

Node.js com Fastify poderá ser utilizado em serviços auxiliares, desde que exista justificativa técnica.

## Justificativas

- Ecossistema maduro para aplicações corporativas.
- Recursos robustos para transações e persistência.
- Integração com Spring Security.
- Suporte a arquitetura modular.
- Ecossistema de testes e observabilidade.
- Relevância no mercado de engenharia de software financeiro.

## Consequências

- Necessidade de aprofundar Java e Spring Boot.
- Padronização dos serviços principais em Java.
- Separação clara entre os serviços principais e auxiliares.
- Maior consistência tecnológica no Banking Core.

## Alternativas consideradas

- Node.js com Fastify como backend principal.
- Arquitetura poliglota desde o início.

## Situação

Decisão aprovada e adotada como padrão arquitetural.