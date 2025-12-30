import ButtonBack from "@/components/Button/ButtonBack";
import TitleRoom from "@/components/TitleRoom";
import { fetchPostByTypeRoomAndPage } from "@/service/Marketing";
import MainRenderItemsPostByType from "../../../components/MainRenderItemsPostByType";

/**
 * Generate SEO metadata for Rental Space page
 */
export async function generateMetadata() {
    const str = 'NextLife: Affordable space for rent';
    const url = '/rental-space';

    return {
        title: str,
        description: str,
        openGraph: {
            title: str,
            description: str,
            url: url,
            type: 'article',
        }
    }
}

/**
 * Rental Space Listing Page
 */
export default async function RentalSpacePage() {
    const page = 1;
    const limit = 5;
    const type = 2; // Rental space type
    const title = 'Rental Space Listings';

    const data = await fetchPostByTypeRoomAndPage(type, page, limit);
    const rooms = data?.data?.data;

    return (
        <div className='mt-[20px]'>
            <div className='flex'>
                <ButtonBack />
                <div className='ml-[10px]'>
                    <TitleRoom title={title} />
                </div>
            </div>

            <MainRenderItemsPostByType
                data={rooms}
                type={type}
                page={page}
                limit={limit}
                title={title}
            />
        </div>
    )
}
