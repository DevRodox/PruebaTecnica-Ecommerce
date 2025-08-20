import { useState, useEffect } from 'react';
import { Search, Filter, X } from 'lucide-react';
import { Input } from '../../../../shared/components/Input/Input';
import { Button } from '../../../../shared/components/Button/Button';
import { Card } from '../../../../shared/components/Card/Card';
import type { ProductFiltersProps } from '../../types';
import { debounce } from '../../../../shared/utils';

export const ProductFilters: React.FC<ProductFiltersProps> = ({
  filters,
  categories,
  onFiltersChange,
  onClearFilters,
}) => {
  const [localSearch, setLocalSearch] = useState(filters.search || '');
  const [showAdvanced, setShowAdvanced] = useState(false);

  const debouncedSearch = debounce((searchValue: string) => {
    onFiltersChange({ ...filters, search: searchValue, page: 1 });
  }, 300);

  useEffect(() => {
    debouncedSearch(localSearch);
  }, [localSearch, debouncedSearch]);

  const handleFilterChange = (key: string, value: string | number | undefined) => {
    onFiltersChange({ ...filters, [key]: value, page: 1 });
  };

  const handleClearFilters = () => {
    setLocalSearch('');
    setShowAdvanced(false);
    onClearFilters();
  };

  const hasActiveFilters = Boolean(
    filters.category || 
    filters.brand || 
    filters.minPrice || 
    filters.maxPrice || 
    filters.search
  );

  return (
    <Card className="mb-6">
      <div className="space-y-4">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <Input
            id="search"
            name="search"
            type="text"
            placeholder="Buscar productos..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="pl-10"
            ariaLabel="Buscar productos"
          />
        </div>

        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowAdvanced(!showAdvanced)}
            ariaLabel="Mostrar filtros avanzados"
          >
            <Filter className="w-4 h-4 mr-2" />
            Filtros {showAdvanced ? 'básicos' : 'avanzados'}
          </Button>

          {hasActiveFilters && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleClearFilters}
              ariaLabel="Limpiar todos los filtros"
            >
              <X className="w-4 h-4 mr-2" />
              Limpiar filtros
            </Button>
          )}
        </div>

        {showAdvanced && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-gray-200">
            <div>
              <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
                Categoría
              </label>
              <select
                id="category"
                value={filters.category || ''}
                onChange={(e) => handleFilterChange('category', e.target.value || undefined)}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
              >
                <option value="">Todas las categorías</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="minPrice" className="block text-sm font-medium text-gray-700 mb-1">
                Precio mínimo
              </label>
              <Input
                id="minPrice"
                name="minPrice"
                type="number"
                placeholder="$0"
                value={filters.minPrice?.toString() || ''}
                onChange={(e) => handleFilterChange('minPrice', e.target.value ? Number(e.target.value) : undefined)}
                ariaLabel="Precio mínimo"
              />
            </div>

            <div>
              <label htmlFor="maxPrice" className="block text-sm font-medium text-gray-700 mb-1">
                Precio máximo
              </label>
              <Input
                id="maxPrice"
                name="maxPrice"
                type="number"
                placeholder="$9999"
                value={filters.maxPrice?.toString() || ''}
                onChange={(e) => handleFilterChange('maxPrice', e.target.value ? Number(e.target.value) : undefined)}
                ariaLabel="Precio máximo"
              />
            </div>

            <div>
              <label htmlFor="sortBy" className="block text-sm font-medium text-gray-700 mb-1">
                Ordenar por
              </label>
              <select
                id="sortBy"
                value={`${filters.sortBy}_${filters.sortOrder}`}
                onChange={(e) => {
                  const [sortBy, sortOrder] = e.target.value.split('_');
                  handleFilterChange('sortBy', sortBy);
                  handleFilterChange('sortOrder', sortOrder);
                }}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
              >
                <option value="name_asc">Nombre A-Z</option>
                <option value="name_desc">Nombre Z-A</option>
                <option value="price_asc">Precio menor a mayor</option>
                <option value="price_desc">Precio mayor a menor</option>
                <option value="rating_desc">Mejor calificación</option>
              </select>
            </div>
          </div>
        )}

        {hasActiveFilters && (
          <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-200">
            {filters.category && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-primary-100 text-primary-800">
                Categoría: {categories.find(c => c.id === filters.category)?.name}
                <button
                  onClick={() => handleFilterChange('category', undefined)}
                  className="ml-2 text-primary-600 hover:text-primary-800"
                  aria-label="Remover filtro de categoría"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {filters.minPrice && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-primary-100 text-primary-800">
                Desde: ${filters.minPrice}
                <button
                  onClick={() => handleFilterChange('minPrice', undefined)}
                  className="ml-2 text-primary-600 hover:text-primary-800"
                  aria-label="Remover filtro de precio mínimo"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {filters.maxPrice && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-primary-100 text-primary-800">
                Hasta: ${filters.maxPrice}
                <button
                  onClick={() => handleFilterChange('maxPrice', undefined)}
                  className="ml-2 text-primary-600 hover:text-primary-800"
                  aria-label="Remover filtro de precio máximo"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
          </div>
        )}
      </div>
    </Card>
  );
};