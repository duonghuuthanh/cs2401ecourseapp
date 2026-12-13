import { ActivityIndicator, FlatList, Image, StatusBar, Text, TouchableOpacity, View } from "react-native";
import Styles from "../../styles/Styles";
import { useEffect, useEffectEvent, useState } from "react";
import Apis, { endpoints } from "../../configs/Apis";
import { Chip, List, Searchbar } from "react-native-paper";
import MyIndicator from "../../components/MyIndicator";

const Home = () => {
    const [categories, setCategories] = useState([]);
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(false);
    const [q, setQ] = useState();
    const [cateId, setCateId] = useState();
    const [page, setPage] = useState(1);

    const loadCategories = async () => {
        let res = await Apis.get(endpoints['categories']);
        setCategories(res.data);
    };

    const loadCourses = async () => {
        try {
            setLoading(true);

            let url = `${endpoints['courses']}?page=${page}`;
            if (q) {
                url = `${url}&search=${q}`;
            }
            if (cateId) {
                url = `${url}&category_id=${cateId}`;
            }

            let res = await Apis.get(url);
            
            if (page === 1)
                setCourses(res.data.results);
            else if (page > 1)
                setCourses([...courses, ...res.data.results]);
        } catch (ex) {
            console.error(ex);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadCategories();
    }, []);
    // debounce
    useEffect(() => {
        let timer = setTimeout(() => {
            loadCourses();
        }, 500);

        return () => clearTimeout(timer);
    }, [q, cateId, page]);

    const loadMore = () => {
        console.info(Math.random());
        setPage(page + 1);
    }

    return (
        <View style={Styles.container}>
            
            <View style={Styles.row}>
                <TouchableOpacity  onPress={() => setCateId(null)}>
                    <Chip style={Styles.margin}>Tất cả</Chip>
                </TouchableOpacity>

                {categories.map(c => <TouchableOpacity key={c.id} onPress={() => setCateId(c.id)}>
                    <Chip style={Styles.margin}>{c.name}</Chip>
                </TouchableOpacity>)}
            </View>

            <Searchbar placeholder="Tìm khóa học..." value={q} onChangeText={setQ} />
            
            <FlatList style={Styles.padding} ListFooterComponent={loading && <MyIndicator />}
                onEndReached={loadMore}
                data={courses} renderItem={({item}) => <List.Item
                                                            title={item.subject}
                                                            description={item.created_date}
                                                            left={props => <Image style={Styles.box} source={{uri: item.image}} />}
                                                        />}
            />
        </View>

    );
}

export default Home;