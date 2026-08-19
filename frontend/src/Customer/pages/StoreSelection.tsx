import { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Store, MapPin, ChevronRight } from "lucide-react";
import type { Store as StoreType } from "@customer/data/mockData";
import { api } from "@/lib/api";
import { useCart } from "@customer/context/CartContext";
import { Button } from "@/components/ui/button";

export default function StoreSelection() {
  const navigate = useNavigate();
  const { setSelectedStore, setSelectedLocation } = useCart();
  
  const [storeSearch, setStoreSearch] = useState("");
  const [selectedStoreId, setSelectedStoreId] = useState("");
  const [selectedLoc, setSelectedLoc] = useState("");
  const [stores, setStores] = useState<StoreType[]>([]);

  useEffect(() => {
    api.stores().then(setStores).catch(() => setStores([]));
  }, []);

  const filteredStores = useMemo(() => {
    if (!storeSearch) return stores;
    return stores.filter((store) =>
      store.name.toLowerCase().includes(storeSearch.toLowerCase())
    );
  }, [storeSearch]);

  const selectedStoreData = stores.find((s) => s.id === selectedStoreId);
  const canContinue = selectedStoreId && selectedLoc;

  const handleContinue = () => {
    if (selectedStoreData && selectedLoc) {
      setSelectedStore(selectedStoreData.name);
      setSelectedLocation(selectedLoc);
      navigate("/customer/mode-selection");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-lg mx-auto px-4 pt-6 pb-8">
        {/* Store Selection Card */}
        <div className="bg-card rounded-2xl shadow-card p-5 mb-4 animate-slide-up">
          <div className="flex items-center gap-2 mb-4">
            <Store className="h-5 w-5 text-primary" />
            <h2 className="font-semibold text-foreground">Select Store</h2>
          </div>
          
          {/* Search Input */}
          <div className="relative mb-3">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search for a store..."
              value={storeSearch}
              onChange={(e) => setStoreSearch(e.target.value)}
              className="w-full h-11 pl-10 pr-4 rounded-xl bg-secondary border-0 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>

          {/* Store List */}
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {filteredStores.map((store) => (
              <button
                key={store.id}
                onClick={() => {
                  setSelectedStoreId(store.id);
                  setSelectedLoc("");
                }}
                className={`
                  w-full p-3 rounded-xl text-left transition-all duration-200
                  ${selectedStoreId === store.id
                    ? "bg-primary/10 border-2 border-primary"
                    : "bg-secondary hover:bg-secondary/80 border-2 border-transparent"
                  }
                `}
              >
                <span className="font-medium text-foreground">{store.name}</span>
                <span className="text-xs text-muted-foreground ml-2">
                  {store.locations.length} locations
                </span>
              </button>
            ))}
            {filteredStores.length === 0 && (
              <p className="text-center text-muted-foreground py-4">
                No stores found
              </p>
            )}
          </div>
        </div>

        {/* Location Selection Card */}
        {selectedStoreData && (
          <div className="bg-card rounded-2xl shadow-card p-5 mb-6 animate-slide-up">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="h-5 w-5 text-primary" />
              <h2 className="font-semibold text-foreground">Select Location</h2>
            </div>
            
            <div className="grid grid-cols-2 gap-2">
              {selectedStoreData.locations.map((location) => (
                <button
                  key={location}
                  onClick={() => setSelectedLoc(location)}
                  className={`
                    p-3 rounded-xl text-sm font-medium transition-all duration-200
                    ${selectedLoc === location
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-foreground hover:bg-secondary/80"
                    }
                  `}
                >
                  {location}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Continue Button */}
        <Button
          onClick={handleContinue}
          disabled={!canContinue}
          className="w-full h-14 text-lg font-semibold rounded-2xl mb-8"
        >
          Continue
          <ChevronRight className="h-5 w-5 ml-2" />
        </Button>
      </div>
    </div>
  );
}
