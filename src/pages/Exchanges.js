import { useEffect, useState, useRef, useContext } from "react";
import ReactPaginate from "react-paginate";
import ExchangesTable from "../components/ExchangesTable";
import currencyListContext from "../store/currencyListContext";

const itemsPerPage = 20;

const Exchanges = () => {
  const { exchanges } = useContext(currencyListContext);
  const tableRef = useRef();

  const [currentRows, setCurrentRows] = useState([]);
  const [pageCount, setPageCount] = useState(0);
  const [rowsOffset, setRowsOffset] = useState(0);

  useEffect(() => {
    const endOffset = rowsOffset + itemsPerPage;
    setCurrentRows(exchanges.slice(rowsOffset, endOffset));
    setPageCount(Math.ceil(exchanges.length / itemsPerPage));
  }, [rowsOffset, exchanges]);

  const handlePageClick = (event) => {
    const newOffset = (event.selected * itemsPerPage) % exchanges.length;
    setRowsOffset(newOffset);
    tableRef.current.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="bg-[#1f2752] min-h-screen px-4 sm:px-6 lg:px-8 py-6">
      <section ref={tableRef} className="mb-8">
        <div className="mb-4">
          <h4 className="text-xl sm:text-2xl font-semibold text-blue-200">
            Exchanges
          </h4>
        </div>
        <div className="bg-white rounded-lg shadow-md overflow-x-auto">
          <ExchangesTable rows={currentRows} />
        </div>

        <div className="mt-6 flex justify-center">
          <ReactPaginate
            breakLabel="..."
            nextLabel=">"
            onPageChange={handlePageClick}
            pageRangeDisplayed={2}
            pageCount={pageCount}
            previousLabel="<"
            renderOnZeroPageCount={null}
            containerClassName="flex gap-2"
            pageClassName=""
            pageLinkClassName="px-3 py-1 rounded-md border border-gray-300 text-gray-700 hover:bg-blue-100 hover:text-blue-700 transition"
            previousClassName=""
            previousLinkClassName="px-3 py-1 rounded-md border border-gray-300 text-gray-700 hover:bg-blue-100 hover:text-blue-700 transition"
            nextClassName=""
            nextLinkClassName="px-3 py-1 rounded-md border border-gray-300 text-gray-700 hover:bg-blue-100 hover:text-blue-700 transition"
            activeClassName="bg-blue-500 text-white border-blue-500"
          />
        </div>
      </section>
    </main>
  );
};

export default Exchanges;
