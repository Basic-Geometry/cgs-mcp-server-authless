// Cache important resources during installation
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open('my-cache').then((cache) => {
      return cache.addAll([
        '/index.html',
        'circle.png',
        'circumference.png',
        'sphere.jpeg',
        'sphereAndCone.jpeg',
        'trigonometry.png',
        'sphereSurface.jpeg',
        'ancientSphereVolume.png',
        'polygon.png',
        'circleSegment.png',
        'cone.jpeg',
        'conePyramidVolume.jpeg',
        'tetraFrame.jpeg',
        'frustumPyramid.jpeg',
        'frustumCone.jpeg',
        'tetrahedron.jpeg',
        'square.png',
        'cube.jpeg',
        'cylinder.jpg',
        'ornament.jpeg',
        'shapes.jpeg',
        'sphereConeComparison.jpeg',
        'crystal.jpeg',
        'piApproximation.jpg',
        'traditionalTangency.png',
        'arcAndLine.png',
        'arcAndOverlappingLine.png',
        'isoperimetry.png',
        'polygonApproximation.png',
        'equityFigure.png',
        'equityFigure2.png',
        'circleArea.png',
        'cubeDissection.jpeg'
      ]);
    })
  );
});

// Serve cached content or fetch from network
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      // Check if the request is for an image
      if (event.request.destination === 'image') {
        return response || fetch(event.request).then((networkResponse) => {
          // Cache the new image and return the network response
          return caches.open('my-cache').then((cache) => {
            cache.put(event.request, networkResponse.clone());
            return networkResponse;
          });
        });
      }
      // For other requests, return the cached response or fetch from network
      return response || fetch(event.request).catch(() => {
        // Return the cached page if fetch fails
        return caches.match('/index.html');
      });
    })
  );
});
