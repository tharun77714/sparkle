'use client';
import React, { useEffect, useState } from 'react';
import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { ChevronDown, Filter as FilterIcon } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { JewelryCard } from '@/components/networks/jewelry-card';
import supabase from '@/lib/supabaseClient';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';

const productOptions = [
  'Bangle', 'Bracelet', 'Broach', 'Chain', 'Earrings', 'Finger Ring', 'Haram',
  'Jewellery Set', 'Maang Tikka', 'Mangalsutra', 'Mangalsutra Set', 'Necklace',
  'Necklace Set', 'Nose Pin', 'Others', 'Pendant', 'Pendant and Earrings Set',
  'Pendant with Chain', 'Pendant with Chain and Earrings Set', 'Waist Belt',
];

function shuffleArray(array: any[]) {
  return array
    .map(value => ({ value, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ value }) => value);
}

export default function WomenJewelleryPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [filterOpen, setFilterOpen] = useState(false);
  const [appliedTypes, setAppliedTypes] = useState<string[]>([]);
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [userFavorites, setUserFavorites] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  const handleTypeToggle = (type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const handleApply = () => {
    setAppliedTypes(selectedTypes);
    setFilterOpen(false);
  };

  useEffect(() => {
    async function fetchItems() {
      setLoading(true);
      let query = supabase.from('jewelry_items').select('*').eq('gender', 'Women');
      if (appliedTypes.length > 0) {
        query = query.in('product_type', appliedTypes);
      }
      const { data, error } = await query;
      setItems(shuffleArray(data || []));
      setLoading(false);
    }
    fetchItems();
  }, [appliedTypes]);

  useEffect(() => {
    async function fetchFavorites() {
      if (user) {
        const { data, error } = await supabase
          .from('user_favorites')
          .select('item_id')
          .eq('user_id', user.id);

        if (error) {
          console.error("Error fetching favorites:", error);
          toast({
            title: "Error loading favorites",
            description: "Could not load your favorited items.",
            variant: "destructive",
          });
        } else if (data) {
          setUserFavorites(data.map(f => f.item_id));
        }
      }
    }
    fetchFavorites();
  }, [user, toast]);

  const handleToggleFavorite = async (item: any, isCurrentlyFavorited: boolean) => {
    if (!user) {
      toast({
        title: "Not logged in",
        description: "Please log in to add items to your favorites.",
        variant: "default",
      });
      return;
    }

    if (isCurrentlyFavorited) {
      // Remove from favorites
      const { error } = await supabase
        .from('user_favorites')
        .delete()
        .eq('user_id', user.id)
        .eq('item_id', item.id);

      if (error) {
        console.error("Error removing favorite:", error);
        toast({
          title: "Error removing favorite",
          description: "Could not remove item from favorites.",
          variant: "destructive",
        });
      } else {
        setUserFavorites(prev => prev.filter(id => id !== item.id));
        toast({ title: "Removed from favorites", description: "Item successfully removed from your favorites.", variant: "default" });
      }
    } else {
      // Add to favorites
      const { error: favoriteError } = await supabase
        .from('user_favorites')
        .insert({ user_id: user.id, item_id: item.id });

      if (favoriteError) {
        console.error("Error adding favorite:", favoriteError);
        toast({
          title: "Error adding favorite",
          description: "Could not add item to favorites.",
          variant: "destructive",
        });
      } else {
        setUserFavorites(prev => [...prev, item.id]);
        toast({ title: "Added to favorites", description: "Item successfully added to your favorites!", variant: "default" });
      }
    }
  };

  // Filter items by search term (case-insensitive, partial match)
  const filteredItems = items.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mx-auto py-10">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div className="flex justify-start">
          <Sheet open={filterOpen} onOpenChange={setFilterOpen}>
            <SheetTrigger asChild>
              <button className="flex items-center gap-2 border rounded-full px-8 py-4 text-lg font-medium text-[#3d1515] bg-white shadow hover:bg-gray-50 transition">
                <FilterIcon className="w-6 h-6" />
                Filter
                <ChevronDown className="w-5 h-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="left" className="w-full max-w-xs">
              <SheetHeader>
                <SheetTitle className="text-[#7a2c2c] text-lg font-semibold mb-4">Product</SheetTitle>
              </SheetHeader>
              <div className="flex flex-wrap gap-2 mt-2 mb-4">
                {productOptions.map(option => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => handleTypeToggle(option)}
                    className={`border border-[#7a2c2c] rounded-full px-4 py-1 text-base cursor-pointer transition ${selectedTypes.includes(option) ? 'bg-[#7a2c2c] text-white' : 'text-[#7a2c2c] hover:bg-[#f7eaea]'}`}
                  >
                    {option}
                  </button>
                ))}
              </div>
              <button
                className="w-full bg-[#7a2c2c] text-white py-2 rounded-lg font-semibold mt-2 hover:bg-[#5a1e1e] transition"
                onClick={handleApply}
              >
                Apply Filter
              </button>
            </SheetContent>
          </Sheet>
        </div>
        <input
          type="text"
          placeholder="Search by jewelry name..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="border border-[#7a2c2c] rounded-full px-6 py-3 text-base w-full md:w-80 focus:outline-none focus:ring-2 focus:ring-accent"
        />
      </div>
      <h1 className="text-3xl font-bold mb-8">Women Jewellery</h1>
      {loading ? (
        <div className="text-center py-10 text-gray-500">Loading...</div>
      ) : filteredItems.length === 0 ? (
        <Card className="flex flex-col items-center justify-center py-12 border-dashed bg-muted/20">
          <span className="text-lg text-muted-foreground">No items found for the selected filters or search.</span>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map(item => (
            <JewelryCard
              key={item.id}
              id={item.id}
              name={item.name}
              type={item.product_type}
              style={item.style || ''}
              material={item.material || ''}
              description={item.description}
              imageUrl={item.image_url}
              dataAiHint={item.product_type}
              isFavorited={userFavorites.includes(item.id)}
              onToggleFavorite={(clickedItem, isCurrentlyFavorited) => handleToggleFavorite(clickedItem, isCurrentlyFavorited)}
            />
          ))}
        </div>
      )}
    </div>
  );
} 