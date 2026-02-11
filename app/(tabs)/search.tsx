import { View, Text, Image, FlatList, ActivityIndicator } from 'react-native';
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { images } from '@/constants/images';
import MovieCard from '@/components/MovieCard';
import { fetchMovies } from '@/services/api';
import useFetch from '@/services/useFetch';
import { icons } from '@/constants/icons';
import SearchBar from '@/components/SearchBar';

const Search = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [debouncedQuery, setDebouncedQuery] = useState('');
    const [hasSearched, setHasSearched] = useState(false);
    const timeoutRef = useRef(null);

    // Debounce effect for search query
    useEffect(() => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }

        timeoutRef.current = setTimeout(() => {
            const trimmedQuery = searchQuery.trim();
            setDebouncedQuery(trimmedQuery);
            setHasSearched(!!trimmedQuery);
        }, 500);

        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, [searchQuery]);

    // Use a stable callback for fetchMovies
    const getMovies = useCallback(() => {
        if (!debouncedQuery) {
            return Promise.resolve([]);
        }
        return fetchMovies({ query: debouncedQuery });
    }, [debouncedQuery]);

    const {
        data: movies = [],
        loading,
        error
    } = useFetch(getMovies, false, [debouncedQuery]);

    // Effect to update search count when results are loaded
    useEffect(() => {
        const logSearch = async () => {
            // Only log search if:
            // 1. We have a debounced query
            // 2. We have movies from search
            // 3. The search was actually performed
            if (hasSearched && debouncedQuery && movies && movies.length > 0) {
                try {
                    await updateSearchCount(debouncedQuery, movies[0]);
                } catch (error) {
                    // Silently fail - don't break the UI
                    console.warn('Failed to log search:', error.message);
                }
            }
        };

        logSearch();
    }, [hasSearched, debouncedQuery, movies]);

    return (
        <View className='flex-1 bg-primary'>
            <Image 
                source={images.bg} 
                className='flex-1 absolute w-full h-full z-0' 
                resizeMode='cover' 
            />

            <FlatList 
                data={movies}
                renderItem={({ item }) => <MovieCard {...item} />}
                keyExtractor={(item) => item.id?.toString() || Math.random().toString()}
                className='px-5'
                numColumns={3}
                columnWrapperStyle={{
                    justifyContent: 'center',
                    gap: 16,
                    marginVertical: 16
                }}
                contentContainerStyle={{ paddingBottom: 100 }}
                ListHeaderComponent={
                    <>
                        <View className='w-full flex-row justify-center mt-20 items-center'>
                            <Image source={icons.logo} className='w-12 h-10' />
                        </View>
                        <View className='my-5'>
                            <SearchBar
                                placeholder='Search Movies ...'
                                value={searchQuery}
                                onChangeText={(text) => {
                                    setSearchQuery(text);
                                }}
                                onSubmitEditing={() => {
                                    // Immediate search on submit
                                    if (timeoutRef.current) {
                                        clearTimeout(timeoutRef.current);
                                    }
                                    const trimmedQuery = searchQuery.trim();
                                    setDebouncedQuery(trimmedQuery);
                                    setHasSearched(!!trimmedQuery);
                                }}
                            />
                        </View>

                        {loading && (
                            <View className="py-4">
                                <ActivityIndicator size='large' color='#0000ff' />
                            </View>
                        )}
                        {error && (
                            <Text className='text-red-500 px-5 py-3'>Error: {error.message}</Text>
                        )}
                        {!loading && !error && debouncedQuery && movies && movies.length > 0 && (
                            <Text className='text-xl text-white font-bold px-5 my-3'>
                                Search Results For {' '}
                                <Text className='text-accent'>{debouncedQuery}</Text>
                            </Text>
                        )}
                    </>
                }
                ListEmptyComponent={
                    !loading && !error && debouncedQuery && movies && movies.length === 0 ? (
                        <Text className='text-white text-center my-5'>
                            No movies found for "{debouncedQuery}"
                        </Text>
                    ) : !loading && !error && !debouncedQuery ? (
                        <Text className='text-gray-400 text-center my-5'>
                            Search For Movies
                        </Text>
                    ) : null
                }
                removeClippedSubviews={false}
                maxToRenderPerBatch={10}
                updateCellsBatchingPeriod={50}
                windowSize={5}
            />
        </View>
    );
};

export default Search;