import React, { use, useContext } from "react";
import Cousin from "./Cousin";
import { AssetContext, MoneyContext } from "./FamilyTree";

const Aunt = ({ asset }) => {
  const [money, setMoney] = use(MoneyContext);

  const newAsset = useContext(AssetContext);

  const handleAddMoney = () => {
    setMoney(money + 5000);
  };
  return (
    <div>
      <h3>Aunt</h3>

      <section className="flex">
        <Cousin asset={asset} name="Zion"></Cousin>
        <Cousin name="Melisa"></Cousin>
        <button onClick={handleAddMoney}>Add 5000 tk: </button>
      </section>
    </div>
  );
};

export default Aunt;
