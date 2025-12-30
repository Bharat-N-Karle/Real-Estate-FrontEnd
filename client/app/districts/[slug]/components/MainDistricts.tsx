'use client';
import { useState } from 'react';
import FeaturedRoomList from '@/components/RoomList';
import { Button, message } from "antd";
import { fetchPostByTypeRoomAndPage } from '@/service/Marketing'
import ButtonBack from '@/components/Button/ButtonBack';
import { getDistrictAction } from '@/service/actions/DistrictAction';

type Props = {
    data: any;
    type: number;
    page: number;
    limit: number;
    title: string;
}

export default function MainDistricts({ data, type, page, limit, title }: Props) {
    const [dataPost, setDataPost] = useState<any>(data);
    const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
    const [isPage, setIsPage] = useState<number>(page);
    const [hasMore, setHasMore] = useState<boolean>(true);

    const handleLoadMore = async () => {
        try {
            setIsLoadingMore(true);
            const newPage = isPage + 1;
            const data = await fetchPostByTypeRoomAndPage(type, newPage, limit);
            const rooms = data?.data?.data;

            if (rooms && rooms.length > 0) {
                setDataPost((prevData: any) => [...prevData, ...rooms]);
                setIsPage(newPage);
            } else {
                setHasMore(false);
            }
        } catch (e) {
            console.error('Error loading data:', e);
            message.error('An error occurred while loading data.');
        } finally {
            setIsLoadingMore(false);
        }
    }

    return (
        <>
            {dataPost?.length > 0 ? (
                <div className='mt-[20px] mb-[20px]'>
                    <FeaturedRoomList
                        rooms={dataPost}
                        isLoadingMore={false}
                        PAGE_SIZE={8}
                    />

                    <div className='flex justify-center'>
                        {hasMore && (
                            <Button
                                onClick={handleLoadMore}
                                disabled={isLoadingMore}
                                loading={isLoadingMore}
                                className="mt-4"
                                type="primary"
                            >
                                {isLoadingMore ? "Loading..." : "Load more"}
                            </Button>
                        )}
                    </div>

                    {!hasMore && (
                        <p className="text-center text-gray-500 mt-4">
                            No more data to display.
                        </p>
                    )}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center min-h-[300px] bg-gray-50 rounded-md shadow-md p-6">
                    <p className="text-gray-700 text-lg text-center mb-4">
                        Sorry, there are currently no listings for{" "}
                        <span className="font-semibold">
                            {title.toLowerCase()}
                        </span>{" "}
                        that match your search.
                    </p>

                    <div className='flex justify-center items-center'>
                        <ButtonBack /> Go back
                    </div>
                </div>
            )}
        </>
    )
}
