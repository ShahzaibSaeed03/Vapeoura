import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { HeroSection } from "../hero-section/hero-section";
import { VapeShowcase } from "../vape-showcase/vape-showcase";
import { BenefitsStrip } from "../benefits-strip/benefits-strip";
import { CtaBanner } from "../cta-banner/cta-banner";
import { ExperienceSteps } from "../experience-steps/experience-steps";
import { FaqSection } from "../faq-section/faq-section";
import { FlavorMoodSection } from "../flavor-mood-section/flavor-mood-section";
import { VapeAuraCinematicSection } from "../vape-aura-cinematic-section/vape-aura-cinematic-section";
import { VapeSpotlightSection } from "../vape-spotlight-section/vape-spotlight-section";
import { ProductCategorySection } from "../product-category-section/product-category-section";
import { ContactUsSection } from "../contact-us-section/contact-us-section";
import { Promo1 } from "../promo-1/promo-1";
import { Promo3 } from "../promo-3/promo-3";
import { Promo2 } from "../promo-2/promo-2";
import { Header } from "../share/header/header";
import { Footer } from "../share/footer/footer";

@Component({
  selector: 'app-home',
  imports: [CommonModule, HeroSection, VapeShowcase, BenefitsStrip, CtaBanner, ExperienceSteps, FaqSection, FlavorMoodSection, VapeAuraCinematicSection, VapeSpotlightSection, ProductCategorySection, ContactUsSection,  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent {}
