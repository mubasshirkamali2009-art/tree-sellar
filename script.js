const   categoriesContainer=document.getElementById("Categories-container")
const  treesContainer =document.getElementById("trees-container");
const loadingspener=document.getElementById("spiner");
const  allTreesButton =document.getElementById("all-trees-btn");
const treeDetailsModal  =document.getElementById("tree-details");
const  modalImage  =document.getElementById("modalmage");
const modalTitle=document.getElementById("modalTitle");
const  modalCategory=document.getElementById("madalCategory");
const   modalDescription=document.getElementById("modalDescription");
const modalPrice=document.getElementById("modalPrice");
function showloading(){
  loadingspener.classList.remove("hidden");
  loadingspener.classList.add("flex");
}
function  hiddenloading(){
   loadingspener.classList.add("hidden")
}

async function loadCategorice() {
const  res=
await fetch("https://openapi.programming-hero.com/api/categories",);
const  data =  await res.json();

// console.log(data);
// console.log(categoriesContainer);
data.categories.forEach(categorie => {
  // console.log(categorie)
  const btn=document.createElement("button");
  btn.className="btn btn-outline w-full rounded-lg"
  btn.textContent=categorie.category_name
  btn.onclick=()=>selectCategory(categorie.id,btn)
  categoriesContainer.appendChild(btn);
});
}

 async function selectCategory(categorieid,btn){
  console.log(categorieid,btn);
  
  
showloading();
   const allButtons = document.querySelectorAll("#Categories-container button, #all-trees-btn")
allButtons.forEach(btn=>{
  btn.classList.remove("btn-primary")
  btn.classList.add("btn-outline")
})
btn.classList.add("btn-primary")

const  res=await  
fetch(`https://openapi.programming-hero.com/api/category/${categorieid}`)
const  data   = await res.json();
console.log(data);
treesContainer.innerHTML=""
 displayTrees(data.plants);
 hiddenloading();
 }

allTreesButton.addEventListener("click",()=>{
showloading();
   const allButtons = document.querySelectorAll("#Categories-container button, #all-trees-btn")
allButtons.forEach(btn=>{
  btn.classList.remove("btn-primary")
  btn.classList.add("btn-outline")
})
allTreesButton.classList.add("btn-primary")
treesContainer.innerHTML=""
loadTrees()
})

async  function  loadTrees(){
 showloading();
  const res=await  fetch("https://openapi.programming-hero.com/api/plants")
  const  data=await  res.json();
 hiddenloading();
  displayTrees(data.plants);
 
}

function displayTrees(trees){  
console.log(trees);
trees.forEach(tree=>{console.log(tree);
const   card  =document.createElement("div");
card.className="card bg-base-100  shadow-sm h-100"
card.innerHTML=`
                        <figure>
                            <img 
                            onclick="openTreeModal(${tree.id})"
                            class="h-60  w-full object-cover  cursor-pointer
                           hover:brightness-50 transition duration-300 "
                            src="${tree.image}"
                                alt="Shoes" />
                        </figure>
                        <div class="card-body">
                            <h2 class="card-title cursor-pointer
                             hover:text-[#4ade80]"
                             onclick="openTreeModal(${tree.id})" >${tree.name}   </h2>
                            <p class="line-clamp-3">${tree.description}</p>
                                <div class="badge badge-soft badge-success">${tree.category}</div>
                            <div class="card-actions justify-between">
                                <h2 class="text-xl 
                                text-black font-bold ">${tree.price}   </h2>
                                <button class="btn btn-success text-white">Add To  Cart</button>
                            </div>
                        </div>
                    `;
                    treesContainer.appendChild(card);
                  })
}

async function openTreeModal(treeId){
  console.log(treeId,"treeId");
  const res = await fetch(
    `https://openapi.programming-hero.com/api/plant/${treeId}`);
const data =await res.json();
const  plantDetails=data.plants
console.log(plantDetails,'data');
  treeDetailsModal.showModal();
  modalTitle.textContent=plantDetails.name;
  modalDescription.textContent=plantDetails.description;
modalImage.src=plantDetails.image;
modalCategory.textContent=plantDetails.category;
modalPrice.textContent=plantDetails.price;
}
loadCategorice();
loadTrees()