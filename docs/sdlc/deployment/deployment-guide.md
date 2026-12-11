# Deployment Guide

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start how-it-deploys -->
Pushes to `main` run `.github/workflows/deploy.yml`, which builds the API image (if there is a backend) and deploys the SPA to AWS Amplify. Commits touching only `docs/sdlc/**` don't deploy. Deployments can also be started from the platform's Deployment tab.
<!-- sdlc:auto:end how-it-deploys -->

<!-- sdlc:auto:start environments -->
| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| SPA Host | React static site (S3 + CloudFront) | Static assets | CDN edge | dev |
| API Service | Spring Boot API (Elastic Beanstalk / ECS) | JVM (Java 21) | 1 instance at dev scale, horizontal headroom | dev |
| Database | Amazon RDS for PostgreSQL 16 | PostgreSQL 16 | Single instance with encryption at rest | dev |
| Email Provider | SendGrid | SaaS HTTPS API | Provider-managed | dev |
<!-- sdlc:auto:end environments -->

<!-- sdlc:auto:start live -->
**Frontend URL:** https://p578051a06da7.dshared.amplifyapp.local

**Backend URL:** https://578051a06da7.local.awsapprunner.local

**Database:** PostgreSQL · aisdlc_578051a06da7

**Version:** 2a44b60d8a23

**Commit:** `2a44b60`

**Finished:** 2026-12-11
<!-- sdlc:auto:end live -->

<!-- sdlc:auto:start topology -->
```mermaid
graph LR
  n_SPA_Host["SPA Host<br/>React static site (S3 + CloudFront)"]
  n_API_Service["API Service<br/>Spring Boot API (Elastic Beanstalk / ECS)"]
  n_Database["Database<br/>Amazon RDS for PostgreSQL 16"]
  n_Email_Provider["Email Provider<br/>SendGrid"]
  n_SPA_Host -->|"HTTPS"| n_API_Service
  n_API_Service -->|"TLS (PostgreSQL)"| n_Database
  n_API_Service -->|"HTTPS"| n_Email_Provider
```
<!-- sdlc:auto:end topology -->
