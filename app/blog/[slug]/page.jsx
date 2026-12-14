import Portfolio from '../../portfolio';
import {posts} from '../../posts';
import {notFound} from 'next/navigation';
export const dynamicParams=false;
export function generateStaticParams(){return posts.map(p=>({slug:p.id}));}
export async function generateMetadata({params}){const {slug}=await params;return {title:posts.find(p=>p.id===slug)?.title||'Blog'};}
export default async function Page({params}){const {slug}=await params;const article=posts.find(p=>p.id===slug);if(!article)notFound();return <Portfolio page="blog" article={article}/>;}
