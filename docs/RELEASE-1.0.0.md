# Release 1.0.0 — Scope and verification

## Included
- Native Android shell and module navigation.
- OpenAI-compatible non-streaming chat request.
- Coding assistant prompt profile.
- Multi-role planning prompt profile.
- Local notes memory.
- Encrypted API credential storage backed by Android Keystore.
- CI workflow producing a debug APK artifact.

## Integration status
Internet search/browser automation, authorized security testing, video/image/audio generation, file ingestion, background automation and sandboxed code execution are represented as planned capability areas only. They must not be described as operational until their service adapters, permission boundaries, tests and observable execution logs are implemented.

## Release gates
1. Gradle clean build succeeds on JDK 17 / Gradle 8.9.
2. Unit tests pass.
3. APK artifact exists and is downloadable from the workflow.
4. Manual Android smoke test confirms launch, settings persistence, credential encryption/decryption and an API request against a test provider.
5. Error responses and missing credentials are shown without leaking API keys.

## Known limitations
- The chat API path is OpenAI Chat Completions compatible.
- Streaming, image/audio/video generation, live web browsing and real code execution are not implemented in this baseline.
- API providers may impose free-tier limits or require billing.
