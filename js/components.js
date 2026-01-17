/**
 * shadcn/ui 컴포넌트 프리뷰 HTML 생성
 */

const ComponentsRenderer = {
  /**
   * 모든 컴포넌트 프리뷰 생성
   * @returns {string} HTML 문자열
   */
  renderAll() {
    return `
      ${this.renderButtons()}
      ${this.renderFormElements()}
      ${this.renderCard()}
      ${this.renderNavbar()}
      ${this.renderBadges()}
      ${this.renderAlert()}
      ${this.renderProgress()}
      ${this.renderSkeleton()}
      ${this.renderContextMenu()}
      ${this.renderTooltip()}
      ${this.renderSidebar()}
    `;
  },

  /**
   * Buttons 컴포넌트
   */
  renderButtons() {
    return `
      <section class="component-section">
        <h2>Buttons</h2>
        <div class="component-showcase">
          <button class="btn btn-default">Default</button>
          <button class="btn btn-secondary-variant">Secondary</button>
          <button class="btn btn-destructive">Destructive</button>
          <button class="btn btn-outline">Outline</button>
          <button class="btn btn-ghost">Ghost</button>
        </div>
      </section>
    `;
  },

  /**
   * Form Elements 컴포넌트
   */
  renderFormElements() {
    return `
      <section class="component-section">
        <h2>Form Elements</h2>
        <div class="component-showcase" style="flex-direction: column; align-items: flex-start;">
          <!-- Input -->
          <div style="display: flex; flex-direction: column; gap: 0.5rem;">
            <label style="font-size: 0.875rem; font-weight: 500;">Input</label>
            <input type="text" class="input" placeholder="Enter text..." />
            <input type="text" class="input" value="Focused input" />
            <input type="text" class="input" placeholder="Disabled" disabled />
          </div>

          <!-- Checkbox -->
          <div style="display: flex; gap: 1rem; margin-top: 1rem;">
            <div class="checkbox-wrapper">
              <input type="checkbox" class="checkbox" id="check1" checked />
              <label for="check1" style="font-size: 0.875rem;">Checked</label>
            </div>
            <div class="checkbox-wrapper">
              <input type="checkbox" class="checkbox" id="check2" />
              <label for="check2" style="font-size: 0.875rem;">Unchecked</label>
            </div>
          </div>

          <!-- Toggle Switch -->
          <div style="display: flex; gap: 1rem; margin-top: 1rem; align-items: center;">
            <div style="display: flex; align-items: center; gap: 0.5rem;">
              <div class="toggle active" onclick="this.classList.toggle('active')"></div>
              <span style="font-size: 0.875rem;">Toggle On</span>
            </div>
            <div style="display: flex; align-items: center; gap: 0.5rem;">
              <div class="toggle" onclick="this.classList.toggle('active')"></div>
              <span style="font-size: 0.875rem;">Toggle Off</span>
            </div>
          </div>

          <!-- Radio -->
          <div style="display: flex; gap: 1rem; margin-top: 1rem;">
            <div class="radio-wrapper">
              <input type="radio" class="radio" name="radio" id="radio1" checked />
              <label for="radio1" style="font-size: 0.875rem;">Selected</label>
            </div>
            <div class="radio-wrapper">
              <input type="radio" class="radio" name="radio" id="radio2" />
              <label for="radio2" style="font-size: 0.875rem;">Unselected</label>
            </div>
          </div>

          <!-- Select -->
          <div style="margin-top: 1rem;">
            <select class="select">
              <option>Select an option</option>
              <option>Option 1</option>
              <option>Option 2</option>
              <option>Option 3</option>
            </select>
          </div>
        </div>
      </section>
    `;
  },

  /**
   * Card 컴포넌트
   */
  renderCard() {
    return `
      <section class="component-section">
        <h2>Card</h2>
        <div class="component-showcase">
          <div class="card">
            <h3 class="card-title">Card Title</h3>
            <p class="card-description">
              This is a description of the card. It provides additional context.
            </p>
            <div class="card-content">
              <p style="font-size: 0.875rem;">Card content goes here.</p>
            </div>
          </div>
        </div>
      </section>
    `;
  },

  /**
   * Navbar 컴포넌트
   */
  renderNavbar() {
    return `
      <section class="component-section">
        <h2>Navbar</h2>
        <div class="component-showcase" style="padding: 0;">
          <nav class="navbar" style="width: 100%; border: none; border-radius: 0;">
            <div class="navbar-logo">Logo</div>
            <div class="navbar-menu">
              <a href="#" class="navbar-item active">Home</a>
              <a href="#" class="navbar-item">About</a>
              <a href="#" class="navbar-item">Services</a>
              <a href="#" class="navbar-item">Contact</a>
            </div>
          </nav>
        </div>
      </section>
    `;
  },

  /**
   * Badges 컴포넌트
   */
  renderBadges() {
    return `
      <section class="component-section">
        <h2>Badges</h2>
        <div class="component-showcase">
          <span class="badge badge-default">Default</span>
          <span class="badge badge-secondary">Secondary</span>
          <span class="badge badge-destructive">Destructive</span>
          <span class="badge badge-outline">Outline</span>
        </div>
      </section>
    `;
  },

  /**
   * Alert 컴포넌트
   */
  renderAlert() {
    return `
      <section class="component-section">
        <h2>Alert</h2>
        <div class="component-showcase">
          <div class="alert">
            <div class="alert-title">Alert Title</div>
            <div class="alert-description">
              This is an alert description that provides important information to the user.
            </div>
          </div>
        </div>
      </section>
    `;
  },

  /**
   * Progress 컴포넌트
   */
  renderProgress() {
    return `
      <section class="component-section">
        <h2>Progress</h2>
        <div class="component-showcase">
          <div class="progress">
            <div class="progress-bar" style="width: 60%;"></div>
          </div>
        </div>
      </section>
    `;
  },

  /**
   * Skeleton 컴포넌트
   */
  renderSkeleton() {
    return `
      <section class="component-section">
        <h2>Skeleton</h2>
        <div class="component-showcase" style="flex-direction: column; width: 100%; max-width: 300px;">
          <div class="skeleton skeleton-line"></div>
          <div class="skeleton skeleton-line"></div>
          <div class="skeleton skeleton-line"></div>
        </div>
      </section>
    `;
  },

  /**
   * Context Menu 컴포넌트
   */
  renderContextMenu() {
    return `
      <section class="component-section">
        <h2>Context Menu</h2>
        <div class="component-showcase">
          <div class="context-menu">
            <div class="context-menu-item">New File</div>
            <div class="context-menu-item">New Folder</div>
            <div class="context-menu-separator"></div>
            <div class="context-menu-item">Copy</div>
            <div class="context-menu-item">Paste</div>
            <div class="context-menu-separator"></div>
            <div class="context-menu-item">Delete</div>
          </div>
        </div>
      </section>
    `;
  },

  /**
   * Tooltip 컴포넌트
   */
  renderTooltip() {
    return `
      <section class="component-section">
        <h2>Tooltip</h2>
        <div class="component-showcase">
          <div class="tooltip-trigger">
            Hover me
            <div class="tooltip">This is a tooltip</div>
          </div>
        </div>
      </section>
    `;
  },

  /**
   * Sidebar 컴포넌트
   */
  renderSidebar() {
    return `
      <section class="component-section">
        <h2>Sidebar</h2>
        <div class="component-showcase">
          <div class="sidebar-component">
            <div class="sidebar-header">Navigation</div>
            <div class="sidebar-menu">
              <div class="sidebar-item active">Dashboard</div>
              <div class="sidebar-item">Projects</div>
              <div class="sidebar-item">Tasks</div>
              <div class="sidebar-item">Settings</div>
            </div>
          </div>
        </div>
      </section>
    `;
  }
};
