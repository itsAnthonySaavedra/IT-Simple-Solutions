/**
 * components.js
 * 
 * S.O.L.I.D Principle: Single Responsibility.
 * This module is solely responsible for rendering shared UI components (Navigation & Modals)
 * across the application to ensure the D.R.Y. (Don't Repeat Yourself) principle.
 */

class UIComponents {
  constructor() {
    this.currentPage = window.location.pathname.split('/').pop() || 'index.html';
  }

  renderNavigation() {
    const navigationContainer = document.getElementById('app-navigation');
    if (!navigationContainer) return;

    const navHtml = `
      <header id="main-header">
        <div class="logo-section">
          <img src="assets/images/logo.png" alt="IT Simple Solutions Logo" class="nav-logo" />
          <span>IT SIMPLE SOLUTIONS INC.</span>
        </div>
        <nav>
          <a href="index.html" class="${this.currentPage === 'index.html' ? 'active' : ''}">Home</a>
          <a href="products.html" class="${this.currentPage === 'products.html' ? 'active' : ''}">Products</a>
          <a href="contact.html" class="${this.currentPage === 'contact.html' ? 'active' : ''}">Contact</a>
          <a href="updates.html" class="${this.currentPage === 'updates.html' ? 'active' : ''}">Updates</a>
        </nav>
        <button class="magnetic-btn quotation-trigger">QUOTATION</button>
      </header>
    `;
    navigationContainer.innerHTML = navHtml;
  }

  renderQuotationModal() {
    const modalHtml = `
      <div id="quotation-modal" class="modal-overlay">
        <div class="modal-content bento-item">
          <button class="close-modal">&times;</button>
          <h2 style="font-family: var(--font-display); font-size: 2rem; margin-bottom: 1rem;">Quotation Form</h2>
          <p style="color: var(--text-muted); font-size: 0.9rem; line-height: 1.5; margin-bottom: 2rem;">
            After you fill out this quotation request, we will contact you to go over details and availability before the quotation is completed. If you would like faster service and direct information on current stock and pricing please contact us at <strong>+032 511-2835</strong> or <strong>support@itssimple.ph</strong>
          </p>
          
          <form class="cinematic-form" id="quotation-form">
            <div class="form-group">
              <label>Are you a new or existing customer?</label>
              <div class="radio-group">
                <label><input type="radio" name="customer_type" value="new"> I am a new customer</label>
                <label><input type="radio" name="customer_type" value="existing"> I am an existing customer</label>
              </div>
            </div>
            
            <div class="form-group">
              <label>What is the item you would like to order? <span class="req">*</span></label>
              <input type="text" required placeholder="Your answer">
            </div>
            
            <div class="form-group">
              <label>Your name <span class="req">*</span></label>
              <input type="text" required placeholder="Your answer">
            </div>
            
            <div class="form-group">
              <label>Phone number <span class="req">*</span></label>
              <input type="tel" required placeholder="Your answer">
            </div>
            
            <div class="form-group">
              <label>E-mail</label>
              <input type="email" placeholder="Your answer">
            </div>
            
            <div class="form-group">
              <label>Preferred contact method <span class="req">*</span></label>
              <div class="checkbox-group">
                <label><input type="checkbox" name="contact_method" value="phone"> Phone</label>
                <label><input type="checkbox" name="contact_method" value="email"> Email</label>
              </div>
            </div>
            
            <button type="submit" class="magnetic-btn submit-btn">Submit</button>
          </form>
        </div>
      </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHtml);
  }

  initialize() {
    this.renderNavigation();
    this.renderQuotationModal();
  }
}

// Execute immediately to prevent layout shifts
const componentEngine = new UIComponents();
componentEngine.initialize();
