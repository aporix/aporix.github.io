---
title: "Can a test turn on a real light?"
description: "After pointing the code at a fake, ask who can point it back."
---

A page test writes to a fake device that appends commands to an in-memory list. Two clicks produce one entry. Good.

Who supplies the address of the fake? If the process can read real credentials and contact the real service, one wrong address can turn a test into a real operation.

I want the boundary to hold even when the fake address disappears. Use a temporary directory, supply only test data and restrict access to the mock service. Change the address to a second controlled test service that should be unreachable.

Check the refusal at the caller and the receiving log at the second service. A caller exception alone proves little. A successful write followed by a lost reply can also raise an exception.

[What else can the screenshot miss?](/posts/2026-12-30-02-a2ui/)
