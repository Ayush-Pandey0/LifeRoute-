# LifeRoute — Design & Architecture Decisions

This document explains the main technical and design decisions made for the LifeRoute landing page.

## 1. Technology Stack

* **Vite + React 19:** Used to build the website with reusable React components and fast development.
* **Tailwind CSS v4:** Used for styling, responsive design, and maintaining consistent colors and spacing.
* **Framer Motion:** Used for scroll-based animations, entrance effects, and small interactions.
* **Lucide React:** Used for simple and consistent icons.
* **Oxlint:** Used to check the code for common problems and maintain code quality.

## 2. Design & Visual Style

LifeRoute is designed to feel premium, calm, and simple rather than like a typical SaaS dashboard.

I avoided the common blue and purple AI-style colors and chose a warm color palette:

* **Ivory (`#F4F0E7`)** — main background
* **Obsidian (`#171714`)** — main text and dark sections
* **Sage (`#87927A`)** and **Moss (`#5F6B54`)** — main accent colors
* **Sand (`#DDD5C6`)** and **Stone (`#B8B0A1`)** — borders and secondary text

For typography, I used **Outfit** for UI elements, **Playfair Display** for important headings, and **Plus Jakarta Sans** for body text.

I kept the design clean by using thin borders and limited shadows instead of filling the page with cards and effects.

## 3. Page Structure

LifeRoute is a single-page website divided into reusable React components:

* Navbar
* Hero
* Product Preview
* Trajectory
* How It Works
* Insights
* Final CTA
* Footer

Navigation uses smooth scrolling because the website is designed as one continuous landing page rather than multiple pages.

The dashboard and insights use sample data because the challenge focuses on the frontend. This allows the product concept to be demonstrated without building a backend.

## 4. Animation Strategy

I kept the animations simple and purposeful.

* Cards and sections appear gradually as they enter the screen.
* Some elements use staggered animations so they appear one after another.
* The trajectory section reveals its milestones while scrolling.
* Hover effects provide small interactions on important UI elements.

The goal was to use animation to guide the user's attention and improve the experience, rather than adding animation everywhere.
