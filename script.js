document.addEventListener('DOMContentLoaded', async function() {
  const gallery = document.querySelector('.gallery');
  const lightbox = document.querySelector('.lightbox');
  const lightboxImage = document.querySelector('.lightbox-image');
  const closeBtn = document.querySelector('.close');
  const prevBtn = document.querySelector('.prev');
  const nextBtn = document.querySelector('.next');
  const filterButtons = document.querySelectorAll('.filter-btn');

  let currentIndex = 0;
  let galleryItems = [];

  // const images = [
  //   { src: 'images/nature1.jpg', category: 'nature' },
  //   { src: 'images/nature2.jpg', category: 'nature' },
  //   { src: 'images/animal1.jpg', category: 'animals' },
  //   { src: 'images/animal2.jpg', category: 'animals' },
  //   { src: 'images/people1.jpg', category: 'people' },
  //   { src: 'images/people2.jpg', category: 'people' },
  //   { src: 'images/people3.jpg', category: 'people' },
  //   { src: 'images/people4.jpg', category: 'people' },
  // ];

  const categories = {
    nature: 10,   
    animal: 10,  
    people: 10    
  };

   const images = [];
  for (const category in categories) {
    const count = categories[category];
    for (let i = 1; i <= count; i++) {
      images.push({
        src: `images/${category}${i}.jpg`,
        category: category
      });
    }
  }

  function displayImages(category) {
    gallery.innerHTML = '';

    const filtered = category === 'all'
      ? images
      : images.filter(img => img.category === category);

    filtered.forEach(imgData => {
      const img = document.createElement('img');
      img.src = imgData.src;
      img.alt = imgData.category;
      img.classList.add('gallery-item');
      img.dataset.category = imgData.category;
      img.loading = 'lazy';
      gallery.appendChild(img);
    });

    galleryItems = document.querySelectorAll('.gallery-item');
  }

  displayImages('all');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelector('.filter-btn.active').classList.remove('active');
      btn.classList.add('active');
      const category = btn.dataset.category;
      displayImages(category);
    });
  });

  gallery.addEventListener('click', (e) => {
    if (e.target.classList.contains('gallery-item')) {
      const clickedImage = e.target;
      currentIndex = Array.from(galleryItems).indexOf(clickedImage);
      showImage();
      lightbox.style.display = 'flex';
    }
  });

  function showImage() {
    lightboxImage.src = galleryItems[currentIndex].src;
  }

  closeBtn.addEventListener('click', () => lightbox.style.display = 'none');

  nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % galleryItems.length;
    showImage();
  });

  prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
    showImage();
  });

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.style.display = 'none';
  });

  document.addEventListener('keydown', (e) => {
    if (lightbox.style.display === 'flex') {
      if (e.key === 'ArrowRight') {
        currentIndex = (currentIndex + 1) % galleryItems.length;
        showImage();
      } else if (e.key === 'ArrowLeft') {
        currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
        showImage();
      } else if (e.key === 'Escape') {
        lightbox.style.display = 'none';
      }
    }
  });
});
