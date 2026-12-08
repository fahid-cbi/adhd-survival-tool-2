import { ShoppingCart, X, Plus, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
} from "@/components/ui/sheet";
import { useCart } from "@/contexts/CartContext";
import { useNavigate } from "@/lib/router-compat";
import { useState } from "react";

export function CartDrawer() {
  const { items, removeFromCart, updateQuantity, totalItems, totalPrice } =
    useCart();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="relative text-primary hover:bg-primary/5"
        >
          <ShoppingCart className="h-5 w-5" />
          {totalItems > 0 && (
            <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
              {totalItems}
            </span>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-md flex flex-col bg-card border-border">
        <SheetHeader>
          <SheetTitle className="font-serif text-2xl text-primary">
            Your Cart
          </SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto py-6 pr-4 -mr-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-primary/50 space-y-4">
              <ShoppingCart className="h-12 w-12 opacity-20" />
              <p>Your cart is empty</p>
              <Button
                variant="outline"
                onClick={() => {
                  setOpen(false);
                  navigate("/products");
                }}
              >
                Browse Products
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 border-b border-border/50 pb-4"
                >
                  <div className="h-20 w-16 bg-muted rounded-sm overflow-hidden shrink-0">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h4 className="font-medium text-primary text-sm line-clamp-2 pr-4">
                          {item.title}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-primary/40 hover:text-destructive shrink-0"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="text-accent font-medium text-sm mt-1">
                        {item.price}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 mt-2">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        className="h-6 w-6 rounded-full border border-border flex items-center justify-center text-primary hover:bg-primary/5"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="text-sm font-medium w-4 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="h-6 w-6 rounded-full border border-border flex items-center justify-center text-primary hover:bg-primary/5"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <SheetFooter className="border-t border-border pt-6 flex-col sm:flex-col gap-4">
            <div className="flex justify-between w-full items-center">
              <span className="font-medium text-primary">Subtotal</span>
              <span className="font-serif text-xl text-primary">
                ${totalPrice.toFixed(2)}
              </span>
            </div>
            <p className="text-xs text-primary/50 text-center">
              Taxes and discounts calculated at checkout.
            </p>
            <Button
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-12"
              onClick={() => {
                setOpen(false);
                navigate("/checkout");
              }}
            >
              Proceed to Checkout
            </Button>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
