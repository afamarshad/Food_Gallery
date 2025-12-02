    function filterGallery(category) {
      const items = document.querySelectorAll('.item');
      items.forEach(item => {
        if (category === 'all' || item.classList.contains(category)) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    }

    function openFullImg(pic) {
      document.getElementById('fullImgBox').style.display = 'flex';
      document.getElementById('fullImg').src = pic;
    }

    function closeFullImg() {
      document.getElementById('fullImgBox').style.display = 'none';
    }