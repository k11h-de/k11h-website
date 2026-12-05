Title: Claw RGB: light control for the MSI Claw on Linux, built with AI
Date: 2026-12-02 21:00
Tags: ki, softwareentwicklung, linux, rust
slug: claw-rgb
lang: en
Summary: A small side project: how I used AI tools and Craft Anything to find out how the MSI Claw controls its RGB lighting, and turned that into a plugin for SteamOS.

Not everything here is about security. This project came purely from my own need and shows quite well how software development with AI is changing right now.

### The problem

The MSI Claw is a gaming handheld with RGB rings around the sticks. On Windows you control the lights with MSI Center M. If you install SteamOS, as I did, there is no tool for that: the rings stay permanently rainbow-coloured, and the protocol is not documented.

### The approach

To understand how MSI Center M talks to the controller, I used [Craft Anything](https://github.com/storytold/craft-anything){:target="_blank"} by the ArtCraft team, an open-source tool written in Rust that helps AI agents analyse existing software. It made it possible to trace which USB commands the Windows software sends and where in the controller profile the light settings live. Every value is documented with its source and cross-checked against the Linux kernel's `hid-msi` driver.

An AI coding agent then wrote the actual code from scratch based on that description, without taking over any code or files from MSI. My role: set the goal, review intermediate results, test on the device.

### The result

- a **Decky plugin** for SteamOS game mode: pick effect, colours, speed and brightness in the quick access menu, changes apply instantly,
- a small **Rust program** (window and command line) for desktop mode and other Linux distributions,
- the same effects as on Windows, with even finer brightness steps.

Tested on the Claw A8 with SteamOS 3.11. The source code is on GitHub: [k11h-de/decky-claw-rgb](https://github.com/k11h-de/decky-claw-rgb){:target="_blank"}.

### What I take away

With the right AI tools, an evening of "this should be possible" turns into a finished, tested plugin, without having to be an expert in HID protocols or .NET internals first. What still matters is checking the results instead of trusting them blindly. That applies to tinkering just as much as to security testing.
