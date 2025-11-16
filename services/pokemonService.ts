import { setLoading } from "@/store/slices/uiReactionsSlice";
import { useAxios } from "@/utils";
import { getPokemons } from "@/utils/api-client";
import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "sonner";

export const usePokemonService = () => {
  const dispatch = useDispatch();

  const [limit, setLimit] = useState<number>(12);
  const [page, setPage] = useState<number>(1);
  const [inputValue, setInputValue] = useState("");
  const [search, setSearch] = useState("");
  const [data, setData] = useState<any[]>([])
  const [pagination, setPagination] = useState<any>(null);

  const searchTimeout = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (searchTimeout.current) clearTimeout(searchTimeout.current);

    searchTimeout.current = setTimeout(() => {
      setSearch(inputValue);
      setPage(1);
    }, 2000);

    return () => {
      if (searchTimeout.current) clearTimeout(searchTimeout.current);
    };
  }, [inputValue]);

  useEffect(() => {
    getRetrieveListPokemon(page > 1);
  }, [search, page]);


  const getRetrieveListPokemon = async (append: boolean) => {
    try {
      dispatch(setLoading(true));
      const getPokemonList = await useAxios.get(
        `${getPokemons}?limit=${limit}&page=${page}&search=${search}`
      );

      // console.log("getPokemons", getPokemons)

      const responseData = getPokemonList.data.responseObject;

      if (!responseData) {
        toast.error("no pokemon data")
      }

      const results = responseData.data;
      const paginationInfo = responseData.pagination;

      setData(prev =>
        append ? [...prev, ...results] : results
      );

      setPagination(paginationInfo);

      dispatch(setLoading(false));

    } catch (error: any) {
      dispatch(setLoading(false));
    } finally {
      dispatch(setLoading(false));
    }
  }

  const handleSearchInput = (val: string) => {
    setInputValue(val);
  };

  const handleSearchClick = () => {
    setSearch(inputValue);
    setPage(1);
  };

  const loadMore = () => {
    if (!pagination?.hasMore) return;

    setPage(prev => prev + 1);
  };

  return {
    data,
    search: inputValue,
    handleSearchInput,
    handleSearchClick,
    loadMore,
    pagination,
  };
}

