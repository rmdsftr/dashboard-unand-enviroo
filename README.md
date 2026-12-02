# Dashboard Pengelolaan Sampah Anorganik Kampus

Frontend of the public waste-management dashboard for the Universitas Andalas campus.

![React](https://img.shields.io/badge/React-19.3-61DAFB?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8.4-646CFF?style=flat-square&logo=vite&logoColor=white)
![TanStack Query](https://img.shields.io/badge/TanStack%20Query-5-FF4154?style=flat-square&logo=reactquery&logoColor=white)

## Overview

A read-only dashboard that reports how much inorganic waste the campus collects, what it is
made of, and what it earns when sold on to collectors. It combines the two campus waste banks —
**Bank Sampah SWCT** and **Bank Sampah Enviro Andalas** — into a single view, with figures
sourced from the waste-bank records held in the **ENVIROO** main system.

This repository contains the frontend only: a single-page client that reads the dashboard data
from a REST API. The interface is in Indonesian, since it is written for the campus community
it reports on.

## Features

- **Period filter** — this month, the last three months, this year, or a custom date range.
  One filter drives the whole page, and the selection is kept in the URL so a view can be
  shared or bookmarked.
- **Collection totals** — total waste collected per unit (kg, pcs, liter) and the number of
  waste types recorded.
- **Composition by category** — how the collected weight is split across waste categories.
- **Volume per waste type** — a ranking of individual waste types, switchable by unit.
- **Sales trend** — monthly sales to collectors, viewable in rupiah or in points.
- **Waste type detail** — every waste type with its category, unit, volume and sales total,
  with search, sorting and pagination.
- **Waste banks and members** — registered and active member counts for each waste bank.

## Tech stack

- **React 19** + **TypeScript 6**, built with **Vite 8**
- **TanStack Query 5** for data fetching and caching
- Plain CSS with shared design tokens — no UI or chart libraries
- **ESLint 10** with the React Hooks and React Refresh plugins
