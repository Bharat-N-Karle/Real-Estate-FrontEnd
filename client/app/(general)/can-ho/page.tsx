import { fetchPostByTypeRoomAndPage } from '@/service/Marketing'
import TitleRoom from '@/components/TitleRoom';
import ButtonBack from '@/components/Button/ButtonBack';
import MainRenderItemsPostByType from '../../../components/MainRenderItemsPostByType';

/**
 * Generate SEO metadata for the Apartment page
 */
export async function generateMetadata() {
    const str = 'NextLife: Apartments from luxury to affordable at good prices';
    const url = '/apartments';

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
 * Apartment Listing Page
 */
export default async function ApartmentPage() {
    const page = 1;
    const limit = 5;
    const type = 6; // Apartment type
    const title = 'Apartment Listings';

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
