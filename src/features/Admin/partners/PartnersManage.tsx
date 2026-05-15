import PartnersAddSearch from "./components/partners-add-search";
import { Separator } from "@/components/ui/separator";
import { useState } from "react";
import PartnersTable from "./components/partners-table";
import useFetchPartners from "./hooks/useFetchPartners";

export default function PartnersManage() {
    const { partners, refetch } = useFetchPartners()
    const [query, setQuery] = useState("")
    const filtered = partners.filter((r) => r.store_name.toLowerCase().includes(query.toLowerCase()))

    return (
        <>
            <PartnersAddSearch query={query} setQuery={setQuery} refetch={refetch} />
            <Separator />
            <PartnersTable partners={filtered} refetch={refetch} />
        </>
    )
}