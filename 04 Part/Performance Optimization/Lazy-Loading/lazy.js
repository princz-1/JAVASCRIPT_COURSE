// Lazy Image Loading :- Lazy loading is a technique that defers the loading of non-critical resources at page load time. Instead, these resources are loaded at the moment they are needed. This can improve the performance of your application by reducing the initial load time.


let imgs = document.querySelectorAll("img");

const observer = new IntersectionObserver(function(entries, observer){
    entries.forEach(function(entry){
        if(entry.isIntersecting){
            const img = entry.target;
            img.src = img.dataset.src;
            img.classList.add("loaded");
            observer.unobserve(img);
        }
    });
},{
    root: null,
    threshold: 0.1,
});

imgs.forEach(function(img){
    observer.observe(img);
});