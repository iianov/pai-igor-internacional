// Sem popup automático: nenhum overlay abre sozinho (removido em 26/12/2026).
// Mantém apenas a medição de cliques de contacto, com consentimento.
document.querySelectorAll('[data-contact]').forEach(function (a) {
  a.addEventListener('click', function () {
    if (window.paiIgorMeasurementAllowed) {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: 'whatsapp_click', placement: a.dataset.contact });
    }
  });
});
