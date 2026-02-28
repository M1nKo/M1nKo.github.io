function formatDate(dateStr) {
  const [year, month] = dateStr.split('-');
  const months = [
    "Ene","Feb","Mar","Abr","May","Jun",
    "Jul","Ago","Sep","Oct","Nov","Dic"
  ];
  return `${months[parseInt(month)-1]} ${year}`;
}

/* =========================
   Experiencia profesional
========================= */
fetch('./data/experience.json')
  .then(res => res.json())
  .then(jobs => {
    const container = document.getElementById('experience-container');
    container.innerHTML = '';

    jobs.forEach(job => {
      const item = document.createElement('div');
      item.classList.add('timeline-item');

      const endDate = job.end ? formatDate(job.end) : "Actualidad";

      item.innerHTML = `
        <div class="timeline-content">
          <div class="job-header">
            <img src="${job.logo}" class="company-logo" alt="${job.company}">
            <div class="job-title">
              <h3>${job.role}</h3>
              <h4>${job.company}</h4>
              <p class="meta">${formatDate(job.start)} - ${endDate} · ${job.type}</p>
              <p class="location">${job.location}</p>
            </div>
          </div>
          ${job.description.map(d => `<p>${d}</p>`).join('')}
          <div class="tech">${job.technologies.map(t => `<span>${t}</span>`).join('')}</div>
        </div>
      `;
      container.appendChild(item);
    });
  });


/* =========================
   Certificaciones
========================= */
fetch('./data/certifications.json')
  .then(res => res.json())
  .then(certs => {
    const container = document.getElementById('certifications-container');
    container.innerHTML = '';

    certs.forEach(cert => {
      const item = document.createElement('div');
      item.classList.add('timeline-item'); // reutilizamos estilo de experiencia

      item.innerHTML = `
        <div class="timeline-content">
          <div class="job-header">
            <img src="${cert.logo}" class="company-logo" alt="${cert.issuer}">
            <div class="job-title">
              <h3>${cert.title}</h3>
              <h4>${cert.issuer}</h4>
              <p class="meta">Expedición: ${formatDate(cert.issued)}</p>
              ${cert.credentialId ? `<p>ID de la credencial: ${cert.credentialId}</p>` : ''}
              ${cert.skills ? `<p>Aptitudes: ${cert.skills.join(', ')}</p>` : ''}
              ${cert.link ? `<a href="${cert.link}" target="_blank" class="cert-link">Mostrar credencial</a>` : ''}
            </div>
          </div>
        </div>
      `;
      container.appendChild(item);
    });
  });

/* =========================
   Actualizar año del footer
========================= */
document.addEventListener('DOMContentLoaded', () => {
  const footerYear = document.querySelector('.footer-text');
  if (footerYear) {
    const currentYear = new Date().getFullYear();
    footerYear.textContent = `© ${currentYear} Javier Barranco Castro`;
  }
});

const header = document.querySelector('h1');
const text = header.textContent;
header.textContent = '';

let i = 0;
const typing = setInterval(() => {
  if(i < text.length) {
    header.textContent += text[i];
    i++;
  } else {
    clearInterval(typing);
  }
}, 100);