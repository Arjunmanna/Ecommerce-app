import React from 'react'

export default function Category({ finalCategory, setCatName }) {
  let cat = finalCategory.map((v, i) => {
    const label = typeof v === 'string' ? v : v.name;
    const slug = typeof v === 'string' ? v : v.slug;

    return (
      <li
        onClick={() => setCatName(slug)}
        key={i}
        className='bg-[#ccc] p-[7px] cursor-pointer text-[20px] font-serif font-[500] mb-2 hover:bg-[#aaa]'>
        {label}
      </li>
    );
  });

  return (
    <div>
      <h3 className='text-[25px] font-[500] p-[10px]'>
        Product Category
      </h3>
      <ul>
        {cat}
      </ul>
    </div>
  );
}

