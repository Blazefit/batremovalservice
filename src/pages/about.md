---
layout: base.njk
title: About Us
description: Learn more about Bat Removal Service, a directory of bat removal and bat exclusion companies.
permalink: /about/index.html
---

<section class="page-header">
  <div class="container">
    <h1>About {{ config.siteName }}</h1>
  </div>
</section>

<section class="content-section">
  <div class="container">
    <div class="content-wrapper">
      <h2>Our Mission</h2>
      <p>We help homeowners find local bat removal and bat exclusion companies. This directory is built for searches like bat removal near me, bat removal cost questions, and city-specific queries such as bat removal in your city and state.</p>

      <h2>What We Cover</h2>
      <p>{{ config.siteName }} lists {{ config.servicePlural }} and related work when known, including:</p>
      <ul>
        {% for service in config.serviceTypes %}
        <li>{{ service }}</li>
        {% endfor %}
      </ul>
      <p>We aim to keep contact details and service information current. Each listing shows its source and last-verified date when available.</p>

      <h2>For Business Owners</h2>
      <p>If you operate a {{ config.serviceName }}, you can:</p>
      <ul>
        <li>Claim and manage your listing</li>
        <li>Request featured placement for increased visibility</li>
        <li>Reach homeowners searching for bat removal near them</li>
        <li>Keep services, phone, and website details accurate</li>
      </ul>

      <p><a href="{{ '/get-featured/' | url }}" class="btn btn-primary">Get Featured Today</a></p>

      <h2>Contact Us</h2>
      <p>Questions or feedback are welcome.</p>
      <p>Email: <a href="mailto:{{ config.contactEmail }}">{{ config.contactEmail }}</a></p>
    </div>
  </div>
</section>
