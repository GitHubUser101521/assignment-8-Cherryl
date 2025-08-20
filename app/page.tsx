"use client"
import { Typography, Button, Divider, Space } from 'antd'
import { UserOutlined, MailOutlined } from '@ant-design/icons'
import { useState } from 'react'

const { Title, Paragraph, Text } = Typography

function profil() {
    const [ quote, setQuote ] = useState("Makan untuk hidup.")
    const desc = "Sedang menjalani edukasi SMK jurusan RPL. Seorang bilingual, Bahasa dan English, dan sedang mempelajari Mandarin sebagai bahasa ketiga. Mencari kesempatan untuk mengasah keterampilan dan menerapkan pengetahuan RPL dalam proyek nyata."
    const goal = "Saat ini saya tertarik mengikuti berbagai lomba. Salah satu lomba yang saya ikuti adalah FITCOM, membuat website e-commerce menggunakan php dan mySql. Harapannya bisa menang, tapi setidaknya akan meningkatkan pemahaman saya terhadap penggunaan backend dan penghubungannya dengan database."
    return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 sm:p-6">
            <div className="w-full max-w-2xl bg-white shadow-xl rounded-2xl p-6 sm:p-10">
                {/* Profile Header Section */}
                <div className="text-center">
                    <Title level={2} className="text-2xl sm:text-3xl !mb-1">Cherryl Callista C.</Title>

                    <Paragraph className="!mb-0 text-gray-600">{ desc }</Paragraph>

                    <Text type="secondary" className="block mt-1 text-sm sm:text-base">
                        <UserOutlined className="mr-1" />
                        Front-end Developer
                    </Text>
                </div>
                
                <Divider className="my-6" />

                {/* Action Buttons Section */}
                <div className="flex justify-center">
                    <Space size="middle" wrap>
                        <Button type="primary" className="rounded-lg shadow-sm">Edit</Button>
                        <Button type="primary" danger className="rounded-lg shadow-sm">Delete</Button>
                        <Button ghost className="rounded-lg">Cancel</Button>
                        <Button disabled className="rounded-lg">Disabled</Button>
                    </Space>
                </div>

                <Divider className="my-6" />

                {/* About Section */}
                <div>
                    <Title level={4} className="text-xl font-semibold !mb-3">
                        About Me
                    </Title>

                    <Paragraph className="!mb-2 text-gray-700">{ goal }</Paragraph>

                    <Paragraph className="!mb-0 text-gray-700">
                        My hobbies: Reading, playing games, watch YouTube
                    </Paragraph>
                </div>
                
                <Divider className="my-6" />

                {/* Footer Section */}
                <div className="text-center">
                    <Space direction="vertical" size="small" className="w-full">
                        <Text copyable className="text-gray-600">
                            cherrylcallistacheniago@gmail.com
                        </Text>
                        <Text
                            editable={{ onChange: setQuote }}
                            className="text-gray-800 italic"
                        >
                            { quote }
                        </Text>
                    </Space>
                </div>
            </div>
        </div>
    )
}

export default profil
