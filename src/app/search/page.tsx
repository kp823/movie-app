import React, { Suspense } from "react";
import SearchResultsClient from "./SearchResultsClient";

export default function SearchPage() {
  // Server component just renders the client component
    return (
        <Suspense fallback={null}>
            <SearchResultsClient />
        </Suspense>
    );
}
