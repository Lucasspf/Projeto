const links = {
  whatsapp: 'https://wa.me/558894917743',
  instagram: 'https://www.instagram.com/panificadora_novaopcaorj/'
};

function openLink(type) {
  const url = links[type];

  if (!url) {
    console.warn('Tipo de link inválido:', type);
    return;
  }

  window.open(url, '_blank', 'noopener,noreferrer');
}

function shareLink() {
  if (!navigator.share) {
    alert('Compartilhamento não suportado neste navegador');
    return;
  }

  navigator.share({
    title: 'Nova Opção Panificadora',
    text: 'Confira o site da Nova Opção Panificadora!',
    url: window.location.href
  }).catch(error => {
    console.log('Compartilhamento cancelado ou falhou:', error);
  });
}