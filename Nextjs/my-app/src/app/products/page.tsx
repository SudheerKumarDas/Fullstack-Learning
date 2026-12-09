"use client";

import React from 'react'
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

async function getCategory() {
    const searchParams = useSearchParams();
    const category = searchParams.get("category");
    return category;
}

const page = () => {
    const category = getCategory();
  return (
    <div>
        <h1>Products List</h1>
        <Suspense fallback={<p>product category loading ...</p>}>
            <p>product : {category}</p>
        </Suspense>
    </div>
  )
}

export default page
