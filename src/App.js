import axios from 'axios';
import './App.css';
import Category from './Category';
import { useEffect, useState } from 'react';

function App() {
  let [finalCategory,setFinalCategory]=useState([]);
  let [finalProduct,setFinalProduct]=useState([]);
  let [catName,setCatName]=useState('');
  let getCategory=()=>{
    axios.get('https://dummyjson.com/products/categories')
    .then((res)=>res.data)
    .then((finalRes)=>{
      setFinalCategory(finalRes);
    })
  }

  let getProducts=()=>{
    axios.get('https://dummyjson.com/products')
    .then((proRes)=>proRes.data)
    .then((finalRes)=>{
      setFinalProduct(finalRes.products);
    })
  }

  useEffect(()=>{
    getCategory();
    getProducts();
  },[])

  useEffect(()=>{
    if(catName!==''){
      axios.get(`https://dummyjson.com/products/category/${catName}`)
      .then((res)=>res.data)
      .then((finalRes)=>{
        setFinalProduct(finalRes.products);
      })
    }
  },[catName])

  let pItems=finalProduct.map((p,i)=>{
    return (
      <ProductItems key={i} pdata={p} />
    )
  })
  return (
    <>
      <div className='py-[40px]'>
        <div className='max-w-[1320px] mx-auto'>
          <h1 className='text-center text-[40px] font-bold mb-[30px]'>Our Products</h1>
          <div className='grid grid-cols-[30%_auto] gap-[20px]'>
            <div>
              <Category finalCategory={finalCategory} setCatName={setCatName} />
            </div>
            <div className='grid grid-cols-3 gap-5'>
              {finalProduct.length>=1 ? pItems: 'No Product Found'}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;

function ProductItems({ pdata }) {
  return (
    <div className='shadow-lg text-center pb-4'>
      <img src={pdata.thumbnail} alt={pdata.title} className='w-full h-[280px] object-cover' />
      <h3 className='text-[20px] font-[500] mt-2'>{pdata.title}</h3>
      <p className='text-[18px] text-[#888]'>${pdata.price.toFixed(2)}</p>
    </div>
  )
}