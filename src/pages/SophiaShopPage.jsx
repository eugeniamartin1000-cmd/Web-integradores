import { Route, Routes } from "react-router-dom";
import ShopBar from "../components/ShopBar";
import "../assets/css/SophiaShopPage.css";
import ItemListContainer from "../components/ItemListContainer";

function SophiaShopPage() {
  return (
    <>
      <div className="sophia-shop">
        <section className="shopbar-container">
          <ShopBar />
        </section>
        <section className="products">
          <ItemListContainer/>
        </section>
      </div>
    </>
  );
}

export default SophiaShopPage;
