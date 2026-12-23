---
title: "Own a Network with Acccess to One Machine"
layout: docs.html
tags: docs
subject: [ "System Administration" ]
description: "Some tips for accessing multiple machines on a network, if you only have good and proper access to one machine."
---

## Some context
I have a home server that I routinely use to backup my laptop, and as a target to push private git repositories to. To access this machine remotely, I use a VPN tunnel. The following documentation will include a few techniques that I sometimes use to get access to other machines on my home network, while not technically having an open remote connection to them. 

### Prerequisites
This documentation assumes that readers have: 

- Two machines that aren't on the same network currently.
- A pre-existing remote connection set-up between the two machines. 
    - If you are unsure how to do this, I have [some documentation](https://makc.co/docs/simple-tailscale-setup/) that might help. 
- `ssh` installed and functioning on both machines. 

### Definitions
Some *definitions* of machines that will be referenced throughout the page: 

| Machine Type | Fictional IP |
| -----------: | ------------ | 
| Laptop (for remote access) | a.a.a.a | 
| VPN address to access server | b.b.b.b | 
| An unrelated machine on LAN | c.c.c.c | 
| Home router address | 192.168.0.1 | 

## Accessing my router dashboard
A shockingly common scenario for me, and as a result one of the first ways that I figured out to own my network: 

1. Open an SSH connection to the remote server with local port forwarding: 
    - The `-L` flag tells ssh to enable local port forwarding. 
    - `8080` specifies port 8080 locally. 
    - `80` specifies port 8080 externally. 
```bash
ssh -L 8080:192.168.0.1:80 user@b.b.b.b 

# Verbose Definition
ssh -L [LOCAL_PORT]:[DESTINATION_HOST]:[DESTINATION_PORT] user@SSH_SERVER
```
2. In a browser, from the laptop (`a.a.a.a`), navigating to `http://localhost:8080` will bring up the router dashboard, just as it could be accessed locally (albeit a good bit slower on bad WiFi).

## Jump box
Using one remote connection to directly jump to another is so common, that there is not only a dedicated ssh flag for doing so, but a pretty well known euphemism for the box used to do so: *Jump box*. 
```bash
ssh -J user@b.b.b.b user@c.c.c.c
```

**Note**: Unless keys have already been traded between all machines in question, this process will still require password authentication for each jump in the process. In the above example I would run the command, be required to provide password authentication for `b.b.b.b`, and then upon success be required to provide authentication for `c.c.c.c`.

## SOCKS5 proxy
Rather than using ssh to just do port forwarding, we can also set up a proxy and essentially masquerade as if we were using my home server on my LAN. Doing this requires a bit more set-up, and in browsers other than Firefox probably requires an extension or changing system settings, but also has it's use case: 

1. Open the ssh connection with: 
    - `1080` is specifying port 1080. 
    - `-D` creates a SOCKS proxy. 
```bash
ssh -D 1080 user@b.b.b.b
```
2. In Firefox settings navigate to: `Privacy & Security` → `Connection and software security` → `Advanced Settings`  → `Proxy Settings` → `Configure Proxy`
3. Setup a manual proxy on SOCKS host `127.0.0.1`.
    - Ensure SOCKS5 is selected.
    - Ensure *Proxy DNS when using SOCKS v5* is selected.

<img class="half" alt="Firefox settings" src="../docs/img/2026-12-22.jpg"/>
<p class="caption">
The Firefox setting menu for manual proxies in version 162.0.2
</p>

From here, we can access our local network as if we were on our LAN. Rather than typing `http://localhost:8080` in the URL bar to access our router dashboard for example, simply type `http://192.168.0.1`, exactly the same as if we weren't remotely connected. Additionally, we can access any services that run on any machines on our LAN with the SOCKS proxy. For example, if there happened to be a [Jellyfin](https://jellyfin.org/) server running on `c.c.c.c` on port `8096`, this could now be accessed remotely at `http://c.c.c.c:8096` without having to set up a second remote connection. 

**Important Note**: When finished be sure to revert to previous proxy settings in Firefox.

## Basic monitoring/snooping with `nmap`
1. Open a standard ssh connection:
```bash
ssh user@b.b.b.b
```
2. Run the `nmap` command to list active devices on LAN subnet: 
```bash
sudo nmap -sn 192.168.0.1/24
```
3. To inspect services running on a specific device: 
```bash
nmap -sV local.IP
```
