---
title: "Data Integrity Rules & When to Break Them"
layout: docs.html
tags: docs
subject: [ "System Administration" ]
description: "Some systems and philosophies around file backups and data integrity that are often not said out loud, but very important none the less, and good to remind oneself of when designing or maintaining a back-up system."
---

{{ description }}

## 3-2-1 -- Backup!
There is a reason that this is the gold standard in the SysAdmin world. Having backups organized in the manor described below protects against file-system corruption, natural disaster, user error and just about every other circumstance that could lead to the destruction or corruption of our precious bits. That being said, 3-2-1 is not a one stop shop for data integrity, and is not always necessary. Any back-up is better than no back-up, and no one should put off having even an imperfect back-up of their data simply because they can't afford to, or don't have the technological knowledge required to set up a state of the art back-up system.

### *3* - Copies of Data
Every branch, or every military the world over claims to have coined the phrase: "Two is one and one is none". Who knows who first made the claim in earnest, but the conventional wisdom in the tech world is to outdo the guys with guns and make sure that there are three copies of any important data. This is the first and probably most important part of the 3-2-1 backup rule: Always maintain three total copies of all data. If it can be managed, it makes a lot of sense for one of these copies to be a *hot spare* on location that can simply be plugged in in place of a production machine in the event of a disaster. But the most important part is ensuring that three copies exist.

### *2* - Different Mediums (or file systems)
The last two rules in 3-2-1 further expand the chances for proper data integrity by making claims about how and where the data should be stored. It is important to ensure that we protect against issues with the actual medium that we use to store the data itself. This can take a lot of different forms, and could look like having two backups on rust and one on tape, or a couple of back-ups using `zfs` as the file-system and a tertiary back-up using `ext4`, or something else entirely. The important point is to protect against issues with the medium that stores data itself, and ensure that no file-system bug, or physical limitation of a storage medium will go rouge and take out all back-ups in one go.

### *1* - Off-site Copy
The last part of the rule exists for much the same reason as the later. If a physical limitation of a storage medium or a file system bug bug has the capacity to wipe out three perfectly good back-ups, it would be unwise to think that a natural disaster or physical attack couldn't do the same thing. For this reason it's of paramount importance to make sure that one back-up exists as geographically far away as you can manage. If the best you can do is a NAS at a friend or family members house, that will probably serve you well, but if you're a billion dollar company and can build a code vault in Antarctica, that will work even better.

## RAID is Not a Backup
Once a certain amount of data is being stored, it get's pretty stupid to not employ a redundant array of independent disks. Just about any operating system targeting servers, and any appliance server that can be purchased will employ software or hardware RAID. This can lead to the misunderstanding that RAID has anything to do at all with protecting data, which it does not. Why then is RAID employed in the first place? To preserve up-time. Being able to pull out a dying disk and resilver a new drive is undeniably helpful, and will likely keep a server up and running where it would otherwise have to be taken down at least long enough to swap over to a hot spare. But thinking that you don't need a proper second backup, because you have a zfs pool or some drives hooked up to a hardware RAID controller, is the first step towards madness. 

It seems, that in this day in age when consumers can easily buy 15tb & 20tb drives from Amazon that RAID is actually not even a technology that a lot of home users would even need to employ. It would be far better to buy two rust drives, put them in two dirty cheap chassis and have all the data mirror across two drives, than it would be to build one massive pet server for twenty-five drives, and no back-up to speak of.

## Pull, Don't Push
There is a great turn of phrase that I heard on the [2.5 Admins Podcast](https://2.5admins.com/): *treat servers like cattle, not pets*. The point here is to treat and production servers, not like precious little things that you can barely get up and running once, but expendable boxes that can be spun up and torn down on a whim. There are a lot of good reason to think about production machines this way, but maybe the most important one, is actually the security use case. The best practice for building a machine that will touch the outside internet, is to assume that at some point it will be infiltrated by ne'er-do-wells, and when that happens we want to limit their capabilities as much as possible. 

I myself have been guilty for years of using my main production server as the control panel for my entire backup system, and setting up cron jobs, or other scripts to push back-ups off to back-up machines. This is pretty inadvisable, as when someone does gain unauthorized access to the production machine, it will all the more easy for them to also gain access to the back-up machine, if the instructions to do so are already on the box. The much better practice to is to lock down and limit the capabilities of a production server as much as possible. This includes making sure that the production machine isn't capable of something as basic as sending off it's own back-ups. The back-up machine should routinely pull back-ups down from production, not the other way around.

## Snapshots, Not Clones
### Varied Backups
Hourly and Daily


## Verify Your Back-ups

## Don't Chain Your Back-ups
Never A to B to C, Always B to A, and C to A

---

## TLDR: 
1. 3-2-1 Backups
    * Don't let perfect be the enemy of the good, back-up your data even if it's not perfect.
2. RAID is not a back-up
    * RAID is fully capable of preventing data loss, but should be considered an up-time improvement not a true data backup.
3. Pull, don't push
    * Unless all your server's are offline
4. Snapshots, not clones
    * Unless you happen to want clones
5. Verify your back-ups
    * This isn't one of the rules to break
6. Don't Chain Your Back-ups
    * This isn't one of the rules to break
