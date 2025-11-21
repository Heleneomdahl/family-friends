"use client";
import { useActionState } from "react";
import { submitProduct } from "@/app/action/action";

const addProduct = () => {
  const [state, postProduct] = useActionState(submitProduct, { error: {} });
  console.log(state);
  return (
    <div className="h-1vh flex items-center justify-center">
      <form action={postProduct}>
        {/* {state.productname &&
          state.productname.length >= 5 &&
          !state.error.productname && (
            <p className="text-green-400">You submitted succesfully</p>
          )} */}
        <div className="mt-8 grid gap-2">
          <div>
            {state.succes && (
              <p className="text-green-500">Tilføjelsen lykkedes</p>
            )}
            {state.error?.productname && (
              <p className="text-rose-500">{state.error.productname}</p>
            )}
            <input
              type="text"
              name="productname"
              placeholder="Produktnavn"
              defaultValue={state.productname}
              className="mr-2 border p-1"
            />
          </div>
          <div>
            <input
              type="number"
              name="productprice"
              placeholder="Produktpris"
              defaultValue={state.productprice}
              className="mr-2 border p-1"
            />
            {state.error?.productprice && (
              <p className="text-rose-500">{state.error.productprice}</p>
            )}
          </div>
          <div>
            <button
              type="submit"
              className="curser-pointer border border-pink-500 bg-pink-300 p-1 text-white"
            >
              Tilføj produkt
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default addProduct;
