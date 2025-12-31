document.addEventListener('DOMContentLoaded', () => {
   // --- Image Gallery Functionality ---
   const mainProductImage = document.querySelector('.main-product-image .current-image');
   const thumbnails = document.querySelectorAll('.thumbnail-gallery .thumbnail');

   thumbnails.forEach(thumbnail => {
       thumbnail.addEventListener('click', () => {
           // Remove 'active' class from all thumbnails
           thumbnails.forEach(t => t.classList.remove('active'));

           // Add 'active' class to the clicked thumbnail
           thumbnail.classList.add('active');

           // Update the main product image
           // Assuming thumbnail src is 'image-product-X-thumbnail.jpg'
           // and main image src is 'image-product-X.jpg'
           const thumbnailSrc = thumbnail.getAttribute('src');
           const mainImageSrc = thumbnailSrc.replace('-thumbnail', '');
           mainProductImage.setAttribute('src', mainImageSrc);
           mainProductImage.setAttribute('alt', thumbnail.getAttribute('alt').replace('thumbnail', ''));
       });
   });

   // Set the first thumbnail as active by default
   if (thumbnails.length > 0) {
       thumbnails[0].classList.add('active');
   }

   // --- Quantity Selector Functionality ---
   const decrementBtn = document.querySelector('.decrement-btn');
   const incrementBtn = document.querySelector('.increment-btn');
   const quantitySpan = document.querySelector('.quantity');
   let currentQuantity = 0;

   function updateQuantityDisplay() {
       quantitySpan.textContent = currentQuantity;
   }

   decrementBtn.addEventListener('click', () => {
       if (currentQuantity > 0) {
           currentQuantity--;
           updateQuantityDisplay();
       }
   });

   incrementBtn.addEventListener('click', () => {
       currentQuantity++;
       updateQuantityDisplay();
   });

   // Initialize quantity display
   updateQuantityDisplay();

   // --- Add to Cart Functionality ---
   const addToCartBtn = document.querySelector('.add-to-cart-btn');
   const cartCountSpan = document.querySelector('.cart-count');
   let cartItems = 0;

   addToCartBtn.addEventListener('click', () => {
       if (currentQuantity > 0) {
           cartItems += currentQuantity;
           cartCountSpan.textContent = cartItems;
           cartCountSpan.style.display = 'block'; // Show cart count
           currentQuantity = 0; // Reset quantity selector
           updateQuantityDisplay();
           alert(`Added ${currentQuantity + cartItems} items to cart! Total items: ${cartItems}`); // Simple feedback
       } else {
           alert('Please select a quantity greater than 0.');
       }
   });
});
