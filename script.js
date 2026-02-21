let filters= {
    Brightness: {
        value: 100,
        min: 0,
        max:200,
        unit: "%",
    },
    Contrast: {
        value: 100,
        min: 0,
        max:200,
        unit: "%",
    },
    Saturation: {
        value: 100,
        min: 0,
        max:200,
        unit: "%",
    },
    Huerotation: {
        value: 0,
        min: 0,
        max:360,
        unit: "deg",
    },
    Blur: {
        value: 0,
        min:0,
        max:20,
        unit: "px",
    },
    Grayscale: {
        value: 0,
        min: 0,
        max:100,
        unit: "%",
    },
    Sepia: {
        value: 0,
        min: 0,
        max:100,
        unit: "%",
    },
    Opacity: {
        value: 100,
        min: 0,
        max:100,
        unit: "%",
    },
    Invert: {
        value: 0,
        min: 0,
        max:200,
        unit: "%",
    }
}

const imageCanvas=document.querySelector("#image-canvas");
const imgInput= document.querySelector("#image-input");
const canvaCtx= imageCanvas.getContext("2d");
const resetBtn= document.querySelector("#reset-btn");
const downloadBtn= document.querySelector("#download-btn");
let file= null;
let image= null;

const filtersContainer= document.querySelector(".filters");

function createFilterElements(name, unit="%", value, min, max){

    const div= document.createElement("div");
    div.classList.add("filter");

    const input= document.createElement("input");
    input.type= "range";
    input.min= min;
    input.max= max;
    input.value= value;
    input.id=name;

    const p= document.createElement("p");
    p.innerText= name;

    div.appendChild(p);
    div.appendChild(input);

    input.addEventListener("input", (event) =>{
        filters[name].value= input.value;
        applyfilters();
    })

    return div;
}

function createfilters() {
    Object.keys(filters).forEach(key => {
    
        const filterElement= createFilterElements(key, filters[key].unit, filters[key].value, filters[key].min, filters[key].max);
        filtersContainer.appendChild(filterElement);
    });
}
createfilters();

imgInput.addEventListener("change", (event) =>{
    
    file= event.target.files[0];
    const imgPlaceholder= document.querySelector(".placeholder");
    imageCanvas.style.display="block";
    imgPlaceholder.style.display= "none";

    const img= new Image();
    img.src= URL.createObjectURL(file);

    img.onload= () =>{
        image= img;
        imageCanvas.width= img.width;
        imageCanvas.height= img.height;
        canvaCtx.drawImage(img, 0, 0);
    }

});

function applyfilters(){
    canvaCtx.clearRect(0,0,imageCanvas.width, imageCanvas.height);
    canvaCtx.filter= (`Brightness(${filters.Brightness.value}${filters.Brightness.unit})
    Contrast(${filters.Contrast.value}${filters.Contrast.unit})
    Saturate(${filters.Saturation.value}${filters.Saturation.unit})
    Hue-rotate(${filters.Huerotation.value}${filters.Huerotation.unit})
    Blur(${filters.Blur.value}${filters.Blur.unit})
    Grayscale(${filters.Grayscale.value}${filters.Grayscale.unit})
    Sepia(${filters.Sepia.value}${filters.Sepia.unit})
    Opacity(${filters.Opacity.value}${filters.Opacity.unit})
    Invert(${filters.Invert.value}${filters.Invert.unit})`).trim();
    canvaCtx.drawImage(image, 0, 0);
}

resetBtn.addEventListener("click", () =>{
    filters= {
    Brightness: {
        value: 100,
        min: 0,
        max:200,
        unit: "%",
    },
    Contrast: {
        value: 100,
        min: 0,
        max:200,
        unit: "%",
    },
    Saturation: {
        value: 100,
        min: 0,
        max:200,
        unit: "%",
    },
    Huerotation: {
        value: 0,
        min: 0,
        max:360,
        unit: "deg",
    },
    Blur: {
        value: 0,
        min:0,
        max:20,
        unit: "px",
    },
    Grayscale: {
        value: 0,
        min: 0,
        max:100,
        unit: "%",
    },
    Sepia: {
        value: 0,
        min: 0,
        max:100,
        unit: "%",
    },
    Opacity: {
        value: 100,
        min: 0,
        max:100,
        unit: "%",
    },
    Invert: {
        value: 0,
        min: 0,
        max:200,
        unit: "%",
    }
    }
    applyfilters();
    filtersContainer.innerHTML= "";
    createfilters();
});

downloadBtn.addEventListener("click", () =>{
    const link= document.createElement("a");
    link.download= "edited-image.png";
    link.href= imageCanvas.toDataURL();
    link.click();
});