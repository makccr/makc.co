---
title: "Wipe Out a Hard Drive with PV"
layout: docs.html
date: 2026-11-29
tags: docs
subject: [ "System Administration" ]
description: "A guide to using pv to wipe out a disk. A simple and easy tool that can do the same thing as tools like dban or ShredOS, but just as well and faster."
---

A guide to using one of the simplest linux tools to wipe data off a drive. Tools like [Derrick's Boot & Nuke](https://dban.org/) or [ShredOS](https://shredos.net/) claim to do a great job of wiping data from used hard drives. The problem is that, ensuring data is erased from a used drive via any method other than sending a drill bit through the platter, isn't going to do what it claims. Dban and ShredOS function by writing several series of data over top of the pre-existing data, which is a cumbersome and long process that may or may not, but definitely won't do anything more than simply writing over all data with zeros using a tool like `pv`. It's also worth noting that while this method is quick and easy, as of 2026 there has yet to be an example of any advanced forensic data recovery method actually managing to recover intact files from a drive that was written over with zeros, even if it was only done once. More in depth information on what is and is not possible via forensic data recovery can be found in Fred Cohen's 2012 article in the *Journal of Digital Forensics, Security and Law*: [The Science of Digital Forensics: Recovery of Data from Overwritten Areas of Magnetic Media](https://pdfs.semanticscholar.org/1f90/cc6f899282da8517273d18f2a3de55bf524a.pdf).

## Identifying the Drive in Question
The first step is to identify the drive in question. Perhaps the easiest way to do this is to simply list all drives attached to a system and use some deduction. `lsblk` is installed by default on nearly every Linux distribution and can be run with the `-f` flag to list all drives, their label, mountpoint, file system and other information:

```bash
lsblk -f

NAME        FSTYPE   FSVER LABEL     UUID               FSAVAIL FSUSE% MOUNTPOINTS
zram0       swap     1     zram0     AAAA-AAAA-AAAA                    [SWAP]
nvme0n1                                                                                  
├─nvme0n1p1 vfat     FAT32           BBBB-BBBB-BBBB        3.5G    11% /boot
└─nvme0n1p2 zfs_memb 5000  zpcachyos CCCC-CCCC-CCCC
sda
└─sda1      btrfs    5000            DDDD-DDDD-DDDD       16.8G    01%
```

If we apply our *thinking cap*, we can generally figure out which drives we are looking at. In the example above there is a nvme SSD with two partitions, and a SATA drive attached with one parition. The SATA drive has a bit over 16GiB available, and we can safely assume this is a flash drive, while the two partitions on the nvme, one of which being mounted at `/boot`, is pretty clear evidence of a system drive. If we were looking to wipe the system drive in the laptop, we now know that were wanting to target `/dve/nvme0n1`, and not `/dev/sda`. `lsblk` does not make it clear, but a link to all drives is stored in `/dev` and we can target it with the path: `/dev/drive_label`.

### Accessing the Drive to Wipe
As one might imagine, wiping a drive while that drive is running the OS and storing the very application that we are trying to wipe the drive with, is a pretty precarious situation to find oneself in. Luckily we can mitigate this by simply launching TailsOS, or some live linux image. Since both `lbslk` and `pv` are ubiquitous and available on most Linux distros by default, we can grab just about any image that supports live boot and roll with it. I have personally used this technique on a Ubuntu image, Manjaro image, the Arch Linux installer and TailsOS. I typically carry a USB key with TailsOS installed, and this works perfectly well for this application.

## Using `pv` to Wipe Drives
We can then use `pv` to wipe a drive in question. This process will work by writing over all of the data on the drive with zeros. Essentially every bit on the drive will be flipped to a zero and that will make data difficult to read. 

**IMPORTANT**: I will once again reiterate that this process is not meant as a permanent way to destroy data on a drive, no software means of wiping data is going to work the same way as physically disabling a hard drive. This software process does however have at least a few advantages: 

- Making a new OS install easier as there will be *no data* on the drive.
    - I have successfully recovered Windows 11 laptops where the Bitlocker password has been lost this way.
- Testing the performance of a drive, as we can watch the speed at which `pv` completes its operation and make some reasonable assumptions about drive performance.
    - If the drive is wiping at 300Mbps and randomly slows down to 2Mbps for an hour, we now know to just toss the thing. 

To actually wipe the drive, simply run `pv` with the `-o` flag and using `/dev/zero` as input: 

```bash
sudo pv /dev/zero -o /dev/nvme0n1

# Replace "/dev/nvme0n1" with your drive's label
```

- `-o` tells `pv` to write the data to a drive. 
- `/dev/zero` tells pv to write nothing but zeros to the drive.
