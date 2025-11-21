"use client";
export const submitProduct = async (prevState, formData) => {
  const error = {};
  const productname = formData.get("productname");
  const productprice = formData.get("productprice");
  if (!productname) {
    error.productname = "Feltet skal udfyldes";
  } else if (productname.length < 5) {
    error.productname = "Feltet skal indeholde mindst 5 tegn";
  }
  if (!productprice) {
    error.productprice = "Feltet skal udfyldes";
  } else if (isNaN(Number(productprice))) {
    error.productprice = "Indtast en gyldig pris";
  }

  if (Object.keys(error).length > 0) {
    return { error, productname };
  }
  return { succes: true };
};
