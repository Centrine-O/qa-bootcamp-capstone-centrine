#!/bin/bash
# Prints the 3 most expensive products in the whole Toolshop catalogue,
# reading every page with no price range (rentals left out, like the shop page).
for p in 1 2 3 4 5 6 7; do
  curl -s "https://api.practicesoftwaretesting.com/products?is_rental=false&page=$p"
  echo
done | python3 -c "
import json, sys
products = [p for line in sys.stdin if line.strip() for p in json.loads(line)['data']]
print('Products in the catalogue:', len(products))
print('Most expensive:')
for p in sorted(products, key=lambda p: p['price'], reverse=True)[:3]:
    print(' ', p['name'], p['price'])
"
