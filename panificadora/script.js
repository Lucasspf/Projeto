function openLink(type) {
  if (type === 'whatsapp') {
    window.open('https://wa.me/558894917743');
  }

  if (type === 'instagram') {
    window.open('https://www.instagram.com/panificadora_novaopcaorj/');
  }
}

function shareLink() {
  if (navigator.share) {
    navigator.share({
      title: 'Nova Opção Panificadora',
      text: 'Confira o site da Nova Opção Panificadora!',
      url: window.location.href
    });
  } else {
    alert('Compartilhamento não suportado neste navegador');
  }
}