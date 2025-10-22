
    const testimonials = [
      {
        quote: "AURA gear changed the game for me. The fabric breathes, moves perfectly, and I never have to adjust mid-workout. My clients ask where I got it every session.",
        author: "Jay",
        role: "Personal Trainer",
      },
      {
        quote: "Finally found activewear that's as intense as my training. The 4-way stretch is unreal, and I love that it's eco-friendly. AURA gets it right.",
        author: "Mila",
        role: "Fitness Coach",
      },
    ];

    const container = document.getElementById("testimonials-container");

    container.innerHTML = testimonials
      .map(
        (t) => `
        <div class="testimonial-card">
          <svg xmlns="http://www.w3.org/2000/svg" class="quote-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 11H7a4 4 0 014-4V5a6 6 0 00-6 6v8h6v-8zM21 11h-2a4 4 0 014-4V5a6 6 0 00-6 6v8h6v-8z" />
          </svg>
          <p>${t.quote}</p>
          <div class="author">
            <div class="author-avatar"></div>
            <div class="author-info">
              <h4>${t.author}</h4>
              <p>${t.role}</p>
            </div>
          </div>
        </div>
      `
      )
      .join("");
 

