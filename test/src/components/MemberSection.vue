<template>
    <div class="title">
        <div class="big-title">
            Member
        </div>
    </div>
    <div class="member-section">
        <img src="/S.png" alt="S曲线背景" class="member-bg-s" />

        <h1 style="text-align: center; margin: 0 auto 100px auto; position: relative; z-index: 2;">
            团队成员
        </h1>
        <div class="members-grid">
            <!-- 第一行：两位成员+空格子 -->
            <div v-for="(member, index) in 3" :key="'row1-' + index" class="member-item">
                <template v-if="index === 0 || index === 1">
                    <img :src="members[index].image" class="member-image" :alt="members[index].name" />
                    <div class="member-info">
                        <p class="member-title">{{ members[index].title }}</p>
                        <h3 class="member-name">{{ members[index].name }}</h3>
                        <p class="member-description">{{ members[index].description }}</p>
                    </div>
                </template>
                <!-- index === 2 时什么都不渲染，空格子 -->
            </div>
            <!-- 后续成员顺序不变 -->
            <div v-for="(member, index) in members.slice(3)" :key="'row2-' + index" class="member-item">
                <img :src="member.image" class="member-image" :alt="member.name" />
                <div class="member-info">
                    <p class="member-title">{{ member.title }}</p>
                    <h3 class="member-name">{{ member.name }}</h3>
                    <p class="member-description">{{ member.description }}</p>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const members = ref([
    {
        name: '何星池',
        title: '项目主理人',
        description: '现任教于杭州电子科技大学钱塘学者特聘副教授，硕导，无锡太湖学院客座教授、浙江传媒学院桐乡研究院特聘研究员。KSDT韩国设计趋势协会会员，杭州市创意设计研究会理事，ADCK亚洲中韩设计协会发起人，策展人。',
        image: '/hxc.png'
    },
    {
        name: '于炜',
        title: '特聘总顾问',
        description: '现任华东理工大学艺术设计与传媒学院院长。浙江省文创产业规划与技术评估中心副主任兼中国长三角IP与网红经济研究院院长。中国电子视像协会创意设计委员会常务理事。',
        image: '/yw.jpg'
    },
    {
        name: '',
        title: '',
        description: '',
        image: ''
    },
    {
        name: 'Myoun Kim',
        title: '特别外援',
        description: '韩国产业设计振兴院主任研究员，蔚山大学照明学院视设计系教授，成均馆大学艺术学院设计管理专业主任教授，Samgung Art&Design Institute校长，成均馆大学艺术学院学部长/成均馆大学设计系硕博士大学院长，美国伊利诺伊大学交换教授。',
        image: '/mk.png'
    },
    {
        name: 'Park, il kwun',
        title: '特别外援',
        description: '韩国国立昌原大学工业设计系副教授视觉信息设计专业，成均馆大学设计学学上、硕士，英国密德萨斯大学创意技术理学硕士，成均馆大学艺术学协同课程攻读博士。',
        image: '/Pik.png'
    },
    {
        name: 'Lefteris',
        title: '特别外援',
        description: '设计师、教育家和播客主持人，曾与跨国公司、文化机构和初创企业合作，创立了“新艺术学校”，建立了“设计教育论坛”，是一位旨在连接全球艺术与设计教育领域的专家。',
        image: '/L.png'
    },
    {
        name: '林成',
        title: '团队成员',
        description: '副教授、硕士生导师，产品设计系主任，中国本土品牌设计研究所所长，杭州电子科技大学三门技术转移中心负责人，',
        image: '/lincheng.png'
    },
    {
        name: '杨超',
        title: '团队成员',
        description: '浙江传媒学院教授，澳门大学博士，曾获德国DAAD艺术家全额奖学金留学布伦瑞克造型艺术学院，曾任芬兰阿尔托大学客座研究员，并于澳门大学获视觉传播博士学位。',
        image: '/yangchao.png'
    },
    {
        name: '陈涤尘',
        title: '团队成员',
        description: '毕业于韩国成均馆大学，设计学博士，浙江师范大学动画系教师。获浙江师范大学优秀班主任称号。韩国DesignScienceInstitute研究院研究员，韩国现代设计协会会员(ico-D），ADCK亚洲设计协会会员，韩国视觉传达设计协会会员、杭州市创意设计研究会会员。',
        image: '/cdc.jpg'
    },
    {
        name: '傅游磊',
        title: '团队成员',
        description: '浙江科技大学（讲师），安吉县浙科研究院研究员；苏州大学博士后。南昌理工学院客座教授。台湾师范大学设计学系设计学专业，设计学博士。中国建筑学会室内设计分会（CIID）会员；福建省机械工程学会工业设计分会第一届理事会常务理事。',
        image: '/fyl.jpg'
    },
    {
        name: '匡振中',
        title: '团队成员',
        description: '工学博士，副教授，任职于杭州电子科技大学计算机学院。',
        image: '/kzz.jpg'
    },
    {
        name: '段盛华',
        title: '团队成员',
        description: '浙江树人大学艺术学院教师，浙江省高等院校设计学科带头人（信息交互设计）（2015，浙江省教育厅），浙江美联文化创意有限公司设计总监。',
        image: '/dsh.jpg'
    },
    {
        name: '葛瑞泉',
        title: '团队成员',
        description: '博士，副教授，硕士生导师，中国计算机学会、IEEE学会会员，',
        image: '/grq.jpg'
    },
    {
        name: '李志明',
        title: '团队成员',
        description: '浙江理工大学副教授、研究生导师。2017主持国家艺术基金青年项目(项目编号:2017-A-05-(328)-0982);《百盛红木》获德国红点奖;海报入选墨西哥第十五届国际海报双年展，日本富山国际海报三年展。',
        image: '/lzm.jpg'
    },
    {
        name: '周逸煊',
        title: '团队成员',
        description: '国立釜山大学设计学博士、浙江师范大学教师、硕士研究生导师、“设计感知”自媒体主理人、中国设计师沙龙理事、韩国人文社会科学研究院研究员。',
        image: '/zyx.png'
    }

]);
</script>

<style scoped>
.member-section {
    padding: 40px 150px;
    background-color: #FBF8EE;
    border-radius: 0 0 150px 150px;

}

.members-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 50px;
    width: 100%;
    position: relative;
    z-index: 2;
}

.member-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
}

.member-image {
    width: 228.5px;
    height: 320px;
    object-fit: cover;
    border-radius: 12px;
    margin-bottom: 20px;
}

.member-info {
    display: flex;
    flex-direction: column;
    align-items: center;
}

.member-title {
    font-size: 16px;
    color: #A6A6A6;
    margin: 0 0 8px 0;
    font-weight: normal;
}

.member-name {
    font-size: 18px;
    font-weight: 600;
    color: #2c3e50;
    margin: 0 0 12px 0;
}

.member-description {
    font-size: 20px;
    color: #000000;
    line-height: 1.6;
    margin: 0;
    max-width: 300px;
}
.big-title {
    font-size: 300px; 
    font-weight: 500;
    color: #ffffff; 
    line-height: 1; 
    position: relative; 
    top: -90px;
    display: flex;
    justify-content: center;
    width: 100%;
}

.title{
  background-color: #FBF8EE;
  position: relative;
  z-index: 0;
  border-radius: 150px 150px 0 0;
  padding: 20px 0 0 0; 
  margin-bottom: -100px;
}

.back {
    background-color: #ffffff;
}

.member-bg-s {
    position: absolute;
    left: 0px;
    top: 0;
    width: 100%;
    height: auto;
    object-fit: cover;
    z-index: 1;
    pointer-events: none;
    user-select: none;
}

.member-section {
    position: relative;
}

/* 响应式设计 */
@media (max-width: 768px) {
    .member-section {
        padding: 20px 10px;
    }

    .members-grid {
        grid-template-columns: 1fr;
        gap: 30px;
    }

    .member-image {
        width: 240px;
        height: 335px;
    }

    .member-title {
        font-size: 14px;
    }

    .member-name {
        font-size: 16px;
    }

    .member-description {
        font-size: 18px;
        max-width: 280px;
    }
}
</style>